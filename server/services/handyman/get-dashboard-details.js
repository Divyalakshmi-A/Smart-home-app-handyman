const {fn, col, literal} = require('sequelize');
const moment = require('moment');

const model = require('../../models/db-connection');

/**
 * Fetches handyman dashboard details, including:
 * - Total active services, completed & upcoming bookings
 * - Today's earnings , monthly revenue
 * - Average rating and review count
 * @param {number} handyman_id - Unique ID of the handyman
 * @returns {Promise<object>} - Returns formatted dashboard details
 * @throws {Error} - Throws an error if the database query fails
 */
const getDashboardDetails = async (handyman_id) => {
  try {
    const db = await model.initializeModels();

    // Get today's date in the format 'YYYY-MM-DD' to filter earnings for the current day.
    const today = moment().format('YYYY-MM-DD');

    // Get the first day of the current month in the format 'YYYY-MM-DD' to filter monthly earnings.
    const startOfMonth = moment().startOf('month').format('YYYY-MM-DD');

    /**
     * Generates a query to fetch handyman dashboard details by aggregating:
     * - Total services, completed & upcoming bookings
     * - Earnings (daily & monthly)
     * - Average rating
     * 
     * Sequelize functions used:
     * - `fn()`: Used to perform aggregate SQL functions like COUNT() and SUM().
     * - `literal()`: Allows writing raw SQL queries within Sequelize.it's used to calculate total earnings for today and the current month.
     * - Since `SUM(total_amount)` is not directly related to the `handymanInfo` model,
     * - we write a raw SQL subquery inside `literal()` to fetch the total earnings separately.
     */
    const dashboardDetails = await db.handymanInfo.findOne({
      'where':{handyman_id, 'is_active':true},
      'attributes':[

        // Count total active services provided by handyman.
        [fn('COUNT', literal('DISTINCT "services"."service_id"')), 'total_services'],

        // Count total bookings
        [fn('COUNT', literal('DISTINCT "services->bookings"."booking_id"')), 'total_bookings'],

        // Count total completed bookings.
        [fn('SUM', literal(`CASE WHEN "services"."handyman_id" = ${handyman_id} AND "services->bookings"."booking_status" = 'Completed' THEN 1 ELSE 0 END`)), 'total_completed_bookings'],

        // Count total upcoming bookings that are accepted but not completed.
        [fn('SUM', literal(`CASE WHEN "services"."handyman_id" = ${handyman_id} AND "services->bookings"."booking_status" = 'Accepted' THEN 1 ELSE 0 END`)), 'total_upcoming_bookings'],

        // Calculate today's earnings by summing up paid invoices where the `updatedAt` date matches today's date.
        [
          fn('COALESCE',
            literal(`(
              SELECT SUM("total_amount") FROM "invoice_details"
              WHERE "payment_status" = 'Paid' 
              AND DATE("updatedAt") = '${today}'
            )`),
            0
          ),
          'today_earnings'
        ],

        // Calculate monthly earnings by summing up paid invoices where the `updatedAt` date is greater than or equal to the start of the month.
        [
          fn('COALESCE',
            literal(`(
              SELECT SUM("invoice_details"."total_amount")
              FROM "invoice_details"
              INNER JOIN "booking" ON "invoice_details"."booking_id" = "booking"."booking_id"
              INNER JOIN "handyman_services" ON "booking"."service_id" = "handyman_services"."service_id"
              WHERE "invoice_details"."payment_status" = 'Paid'
              AND DATE("invoice_details"."updatedAt") >= '${startOfMonth}'
              AND "handyman_services"."handyman_id" = ${handyman_id}
            )`),
            0
          ),
          'month_earnings'
        ],

        // Calculate the total revenue for the handyman by summing up all paid invoices.
        [
          fn('COALESCE',
            literal(`(
              SELECT SUM("invoice_details"."total_amount")
              FROM "invoice_details"
              INNER JOIN "booking" ON "invoice_details"."booking_id" = "booking"."booking_id"
              INNER JOIN "handyman_services" ON "booking"."service_id" = "handyman_services"."service_id"
              WHERE "invoice_details"."payment_status" = 'Paid'
              AND "handyman_services"."handyman_id" = ${handyman_id}
            )`),
            0
          ),
          'total_revenue'
        ],
        
        // Retrieve the handyman's average rating.
        col('profile.rating_average'),

        // Retrieve the handyman's review count.
        col('profile.review_count'),

        //  Fetch the Handyman details (first_name, last_name, business_name, business_type and type)
        'first_name',
        'last_name',
        'business_name',
        'business_type'
      ],
      'include':[
        {
          'model':db.handymanServices,
          'as':'services',
          'required':false,
          'attributes':[],
          'where':{'is_active':true, 'handyman_id':handyman_id},
          'include':[
            {
              'model':db.booking,
              'as':'bookings',
              'required':false,
              'attributes':[],
              'include':[
                {'model':db.invoiceDetails, 'as':'invoices', 'required':false, 'attributes':[]}
              ]
            }
          ]
        },
        {'model':db.handymanProfile, 'as':'profile', 'attributes':[]}
      ],

      /** 
       * Here we used a 'group' because we are using aggregate functions (COUNT, SUM)
       * and also selecting a non-aggregated column (profile.rating_average and profile.review_count).
       * This ensures that rating_average  and review_count is correctly assigned while aggregating booking data.
       * handyman_id is used to group the results by handyman.
      */
      'group':['HandymanInfo.handyman_id',
        'profile.rating_average',
        'profile.review_count',
        'HandymanInfo.first_name',
        'HandymanInfo.last_name',
        'HandymanInfo.business_name',
        'HandymanInfo.business_type'],
      'raw':true
    });

    return {
      'first_name':dashboardDetails?.first_name || null,
      'last_name':dashboardDetails?.last_name || null,
      'business_name':dashboardDetails?.business_name || null,
      'business_type':dashboardDetails?.business_type || null,
      'active_services':parseInt(dashboardDetails?.total_services || 0),
      'total_bookings':parseInt(dashboardDetails?.total_bookings || 0),
      'total_revenue':parseFloat(dashboardDetails?.total_revenue).toFixed(2),
      'completed_bookings':parseInt(dashboardDetails?.total_completed_bookings || 0),
      'upcoming_bookings':parseInt(dashboardDetails?.total_upcoming_bookings || 0),
      'today_earnings':parseFloat(dashboardDetails?.today_earnings || 0).toFixed(2),
      'monthly_revenue':parseFloat(dashboardDetails?.month_earnings || 0).toFixed(2),
      'rating_average':parseFloat(dashboardDetails?.rating_average || 0),
      'review_count':parseInt(dashboardDetails?.review_count || 0)
    };
  } catch (error) {
    throw error;
  }
};

module.exports = {getDashboardDetails};