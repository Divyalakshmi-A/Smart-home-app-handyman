const {Op, fn, col, literal} = require('sequelize');
const moment = require('moment');

const model = require('../../models/db-connection');

/**
 * Fetches handyman dashboard details, including:
 * - Total active services, completed & upcoming bookings
 * - Today's earnings and monthly revenue
 * - Average rating
 * @param {number} handyman_id - Unique ID of the handyman
 * @returns {Promise<object>} - Returns formatted dashboard details
 * @throws {Error} - Throws an error if the database query fails
 */
const getDashboardDetails = async (handyman_id) => {
  try {
    const db = await model.initializeModels();
    const today = moment().format('YYYY-MM-DD');
    const startOfMonth = moment().startOf('month').format('YYYY-MM-DD');

    /**
     * Generates a query to fetch handyman dashboard details by aggregating:
     * - Total services, completed & upcoming bookings
     * - Earnings (daily & monthly)
     * - Average rating
     * 
     * * The `fn` and `literal` functions are used to construct raw SQL expressions for aggregating data,
     * such as counting services, summing earnings, and calculating averages.
     */
    const dashboardDetails = await db.handymanInfo.findOne({
      'where':{handyman_id, 'is_active':true},
      'attributes':[
        [fn('COUNT', col('services.bookings.booking_id')), 'total_services'],
        [fn('SUM', literal('CASE WHEN "services->bookings"."booking_status" = \'Completed\' THEN 1 ELSE 0 END')), 'total_completed_bookings'],
        [fn('SUM', literal('CASE WHEN "services->bookings"."booking_status" = \'Accepted\' THEN 1 ELSE 0 END')), 'total_upcoming_bookings'],
        [fn('COALESCE',
          fn('SUM',
            literal(`CASE WHEN "services->bookings->invoices"."payment_status" = 'Paid' AND DATE("services->bookings->invoices"."createdAt") = '${today}'
             THEN "services->bookings->invoices"."total_amount" ELSE 0 END`)), 
          0), 
        'today_earnings'],
        [fn('COALESCE',
          fn('SUM', 
            literal(`CASE WHEN "services->bookings->invoices"."payment_status" = 'Paid' AND DATE("services->bookings->invoices"."createdAt") >= '${startOfMonth}'
               THEN "services->bookings->invoices"."total_amount" ELSE 0 END`)),
          0), 
        'month_earnings'],
        col('profile.rating_average')
      ],
      'include':[
        {
          'model':db.handymanServices,
          'as':'services',
          'required':false,
          'attributes':[],
          'include':[
            {
              'model':db.booking,
              'as':'bookings',
              'required':false,
              'attributes':[],
              'where':{'booking_status':{[Op.in]:['Completed', 'Accepted']}},
              'include':[{'model':db.invoiceDetails, 'as':'invoices', 'required':false, 'attributes':[]}]
            }
          ]
        },
        {'model':db.handymanProfile, 'as':'profile', 'attributes':[]}
      ],
      'group':['profile.rating_average'],
      'raw':true
    });

    return {
      'total_active_services':parseInt(dashboardDetails?.total_services || 0),
      'total_completed_bookings':parseInt(dashboardDetails?.total_completed_bookings || 0),
      'total_upcoming_bookings':parseInt(dashboardDetails?.total_upcoming_bookings || 0),
      'today_earnings':parseFloat(dashboardDetails?.today_earnings || 0),
      'monthly_revenue':parseFloat(dashboardDetails?.month_earnings || 0),
      'rating_average':parseInt(dashboardDetails?.rating_average || 0)
    };
  } catch (error) {
    throw error;
  }
};

module.exports = {getDashboardDetails};
