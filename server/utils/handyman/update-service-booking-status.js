/**
 * Updates the status of a service booking in the database.
 *
 * @param {string} booking_id - The ID of the booking to be updated.
 * @param {string} status - The new status to set for the booking.
 * @param {Object} db - The database connection object.
 * @param {string|null} [comment=null] - An optional comment to add to the booking record.
 * @returns {Promise<Array>} - Returns an array with the number of affected rows.
 * @throws {Error} - Throws an error if the update operation fails.
 */
const updateServiceBookingStatus = async (booking_id, status, db, comment = null) => {
  try {
    // Initialize the data to be updated
    const updateData = {'booking_status':status};

    // Add comment to updateData if provided
    if (comment !== null) updateData.comment = comment;

    // Perform the update operation on the booking table
    const response = await db.booking.update(updateData, {
      'where':{booking_id}
    });

    // Return the result of the update operation (number of affected rows)
    return response;
  } catch (error) {
    // Throw error for handling by the calling function
    throw error;
  }
};

module.exports = {updateServiceBookingStatus};
