const moment = require('moment');
const {Op} = require('sequelize');

const dbModel = require('../../models/db-connection');
const common = require('../common/utils');

/**
 * Update the booking status every day at midnight from 'Pending' to 'Expired' where service_date is before today 
 * @param {number} attempt - The current attempt count.
 * @returns {Boolean} - Returns true if job is successfully updated.
 * @throws {error} - Throws error if job scheduling fails.
 */
const updateBookingStatusToExpired = async (attempt = 0) => {
  const maxRetry = process.env.RETRY_COUNT;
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
    if (attempt < maxRetry) {
      // eslint-disable-next-line no-console
      console.warn(`updateBookingStatusToExpired method retry attempt: ${attempt + 1}`);
      
      // Delay for 2 seconds before each retry to avoid frequent retries
      await common.delay(2000); 
      return updateBookingStatusToExpired(attempt + 1);
    }
    // eslint-disable-next-line no-console
    console.error('Error in updateBookingStatusToExpired:', error);
    throw error;
  }
};

module.exports = {updateBookingStatusToExpired};