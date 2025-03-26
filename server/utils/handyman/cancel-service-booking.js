const cancel = require('./update-service-booking-status');

/**
 * Cancels a service booking with a mandatory comment explaining the reason for cancellation.
 *
 * @param {string} booking_id - The ID of the service booking to be cancelled.
 * @param {string} status - The new status to update the booking to (e.g., 'Cancelled').
 * @param {object} db - The database connection object.
 * @param {string} comment - A mandatory comment explaining the reason for cancelling the booking.
 * @returns {Promise<object>} - The result of the status update.
 * @throws {Error} - Throws an error if comment is missing or update fails.
 */
const cancelServiceBooking = async (booking_id, status, db, comment) => {
  try {
    // Ensure a comment is provided before proceeding with cancellation
    if (!comment) throw {'status':404, 'message':'Please add comment for cancelling booking'};

    // Update the booking status and include the cancellation comment
    const statusUpdationResponse= await cancel.updateServiceBookingStatus(booking_id, status, db, comment);

    // Check if the cancellation was successful
    if (statusUpdationResponse[0] === 1) return {'status':200, 'message':'Service booking has been successfully cancelled'};
    else throw {'status':400, 'message':'Failed to cancel service booking'};
  } catch (error) {
    throw error;
  }
};

module.exports = {cancelServiceBooking};