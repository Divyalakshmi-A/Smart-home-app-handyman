const cron = require('node-cron');
const moment = require('moment');

const dbModel = require('../../models/db-connection');
const {Op} = require('sequelize');

/**
 * Update the booking status every day at midnight from 'Pending' to 'Expired' where service_date is before today 
 * @returns {true} - Returns true if job is successfully updated.
 */
const updateBookingsStatusToExpired = async () => {
  try {
    // Initializing database models
    const db = await dbModel.initializeModels();

    // Getting current date
    const currentDate = moment.utc().format('YYYY-MM-DD');

    // Updating booking status from 'Pending' to 'Expired' where service_date is before today
    const result = await db.booking.update(
      {'booking_status':'Expired'},
      {
        'where':{
          'booking_status':'Pending',
          'service_date':{[Op.lt]:currentDate}
        }
      }
    );

    // Throw error if update fails
    if (!result) throw new Error('Failed to update booking status');

    return true;
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error in updateBookingsStatusToExpired:', error);
    throw error;
  }
};

/**
 * Schedule a cron job to update booking status every day at 12:00AM from 'Pending' to 'Expired'
 * The staus of booking is updated by calling updateBookingsStatusToExpired function 
 * @throws {error} - Throws error if job scheduling fails. 
 */
const jobScheduler = () => {
  cron.schedule('0 0 * * *', async () => {
    try {
      // eslint-disable-next-line no-console
      console.log('Running job to update booking status to expired');
      await updateBookingsStatusToExpired();
    } catch (error) {
      // eslint-disable-next-line no-console
      console.error('Error in jobScheduler task:', error);
    }
  });
};


module.exports = {updateBookingsStatusToExpired, jobScheduler};