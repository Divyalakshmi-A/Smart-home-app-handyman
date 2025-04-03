const cron = require('node-cron');
const dbModel = require('../../models/db-model');
const moment = require('moment');

const jobMakingBookingStatusExpired = async () => {
  try {
    // Initializing database models
    const db = await dbModel.initializeModels();

    // Updating booking status from 'Pending' to 'Expired' where service_date is before today
    const result = await db.booking.update(
      {'booking_status':'Expired'},
      {
        'where':{
          'booking_status':'Pending',
          'service_date':{'$lt':moment().format('YYYY-MM-DD')}
        }
      }
    );

    if (!result) throw {'message':'Failed to update booking status', 'status':400};

    return result;
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error in jobMakingBookingStatusExpired:', error);
    throw error;
  }
};

// Schedule the job to run every day at midnight
cron.schedule('0 0 * * *', async () => {
  // eslint-disable-next-line no-console
  console.log('Running job to update expired bookings...');
  await jobMakingBookingStatusExpired();
});

module.exports = {jobMakingBookingStatusExpired};