const cron = require('node-cron');
const moment = require('moment');
const {Op} = require('sequelize');

const dbModel = require('../../models/db-connection');

/**
 * Update the booking status every day at midnight from 'Pending' to 'Expired' where service_date is before today 
 * @returns {true} - Returns true if job is successfully updated.
 */
const updateBookingStatusToExpired = async () => {
  try {
    // Initializing database models
    const db = await dbModel.initializeModels();

    // Getting current date
    const currentDate = moment.utc().format('YYYY-MM-DD');

    // Updating booking status from 'Pending' to 'Expired' where service_date is before today
    await db.booking.update(
      {'booking_status':'Expired'},
      {
        'where':{
          'booking_status':'Pending',
          'service_date':{[Op.lt]:currentDate}
        }
      }
    );

    return true;
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error in updateBookingStatusToExpired:', error);
    throw error;
  }
};

/**
 * Schedule a cron job to update booking status every day at 12:00AM from 'Pending' to 'Expired'
 * The staus of booking is updated by calling updateBookingStatusToExpired function 
 * Timezone is set to UTC
 * @throws {error} - Throws error if job scheduling fails. 
 */
const jobScheduler = () => {
  cron.schedule('0 0 * * *', async () => {
    try {
      // eslint-disable-next-line no-console
      console.log('Running job to update booking status to expired');
      await updateBookingStatusToExpired();
    } catch (error) {
      // eslint-disable-next-line no-console
      console.error('Error in jobScheduler - updateBookingStatusToExpired', error);
    }
  }, {
    'scheduled':true,
    'timezone':'UTC'
  });
};


module.exports = {updateBookingStatusToExpired, jobScheduler};