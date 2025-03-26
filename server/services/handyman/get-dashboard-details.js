const moment = require('moment');
const dbmodel = require('../../models/db-connection');

const getDashboardDetails = async (handyman_id) => {
  try {
    const db = await dbmodel.initializeModels();

    const dashboardDetails = await db.handymanInfo.findAll({
      'where':{
        'handyman_id':handyman_id,
        'is_active':true
      },
      'include':[
        {
          'model':db.handymanServices,
          'as':'services',
          'required':false,
          'include':[
            {
              'model':db.booking,
              'as':'bookings',
              'required':false,
              'where':{
                'booking_status':{[db.Sequelize.Op.in]:['Completed', 'Accepted']}
              },
              'include':[
                {
                  'model':db.invoiceDetails,
                  'as':'invoices',
                  'required':false,
                  'where':{
                    'payment_status':'Paid'
                  }
                }
              ]
            }
          ]
        },
        {
          'model':db.handymanProfile,
          'as':'profile',
          'attributes':['handyman_profile_id', 'rating_average', 'review_count'],
          'required':false
        }
      ]
    });

    let completed_count = 0;
    let accepted_count = 0;
    let today_earnings = 0;
    let monthly_earnings = 0;

    for (const handyman of dashboardDetails) {
      const services = handyman?.services || [];

      for (const service of services) {
        const bookings = service?.bookings || [];

        for (const booking of bookings) {
          if (booking.booking_status === 'Completed') {
            completed_count++;
          } else if (booking.booking_status === 'Accepted') {
            accepted_count++;
          }
          const invoice = booking?.invoices;
          if (invoice && invoice.payment_status === 'Paid') {
            const invoiceDate = moment(invoice.createdAt);
            const today = moment().startOf('day');
            const startOfMonth = moment().startOf('month');

            if (invoiceDate.isSame(today, 'day')) {
              today_earnings += parseFloat(invoice.total_amount);
            }

            if (invoiceDate.isSameOrAfter(startOfMonth)) {
              monthly_earnings += parseFloat(invoice.total_amount);
            }
          }
        }
      }
    }

    const formatDashboardDetails = {
      'total_active_services':dashboardDetails.length,
      'total_completed_bookings':completed_count,
      'total_upcomming_bookings':accepted_count,
      'today_earnings':today_earnings,
      'month_earnings':monthly_earnings,
      'rating_average':parseInt(dashboardDetails[0]?.profile?.rating_average || 0)
    };

    return formatDashboardDetails;
  } catch (error) {
    throw error;
  }
};

module.exports = {getDashboardDetails};
