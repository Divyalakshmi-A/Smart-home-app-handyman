const update = require('./update-service-booking-status');

/**
 * Rejects a service booking with a given reason (comment).
 *
 * @param {string} booking_id - The ID of the service booking to reject.
 * @param {string} status - The status to update the booking to (e.g., 'Rejected').
 * @param {object} db - The database connection object.
 * @param {string} comment - The reason for rejecting the booking.
 * @returns {Promise<object>} - The result of the status update.
 * @throws {Error} - Throws an error if the comment is missing or the update fails.
 */
const rejectServiceBooking = async (booking_id, status, db, comment) => {
  try {
    // Ensure a comment is provided for rejecting the booking
    if (!comment) throw {'status':404, 'message':'Please add comment for rejecting booking'};

    // Update the booking status in the database
    const statusUpdationRespose= await update.updateServiceBookingStatus(booking_id, status, db, comment);

    // Check if the status update was successful
    if (statusUpdationRespose[0] === 1) return {'status':200, 'message':'Service booking has been successfully rejected'};
    else throw {'status':400, 'message':'Failed to reject service booking'};
  } catch (error) {
    throw error;
  }

};

module.exports = {rejectServiceBooking};