const moment = require('moment');

const update = require('./update-service-booking-status');

/**
 * Accepts a service booking if the booking date is today or in the future.
 * Rejects the booking if the date is in the past.
 * @param {string} booking_id - The ID of the service booking.
 * @param {string} serviceDate - The date of the service booking in 'YYYY-MM-DD' format.
 * @param {string} status - The status to update the booking to (e.g., 'Accepted').
 * @param {object} db - The database connection object.
 * @param {string} handyman_id - The unique ID of the Handyman.
 * @param {string} user_id - The unique ID of the User. 
 * @returns {Promise<object>} - The result of the status update.
 * @throws {Error} - Throws an error if the booking is expired or update fails.
 */
const acceptServiceBooking = async (booking_id, serviceDate, status, db, handyman_id, user_id) => {

  // Start a transaction
  const transaction = await db.sequelize.transaction();
  try {

    // Convert serviceDate to Moment.js and strip time (date only)
    const bookingDate = moment(serviceDate, 'YYYY-MM-DD').startOf('day');

    // Get current date (date only)
    const currentDate = moment().startOf('day');

    // Compare: Allow same day or future dates, but not past dates
    const isServiceBookingExpired = bookingDate.isBefore(currentDate);

    if (isServiceBookingExpired) throw {'status':400, 'message':'Service booking is expired'};

    // Update the booking status as "Accepted"
    const statusUpdationResponse= await update.updateServiceBookingStatus(booking_id, status, db, comment = null, transaction);

    // Perform the create operation on the chat table
    await db.chat.create({
      'booking_id':booking_id,
      'handyman_id':handyman_id,
      'user_id':user_id
    }, {transaction});
    
    // Commit the transaction
    await transaction.commit();
    
    if (statusUpdationResponse) return {'status':200, 'message':'Service booking accepted successfully'};
    else throw {'status':400, 'message':'Failed to Accept service booking'};
  } catch (error) {
    // Rollback the transaction
    await transaction.rollback();

    // eslint-disable-next-line no-console
    console.error('Failed to Accept service booking: ', error);
    throw error;
  }

};

module.exports = {acceptServiceBooking};