/**
 * Updates the status of a service booking in the database.
 * @param {string} booking_id - The ID of the booking to be updated.
 * @param {string} status - The new status to set for the booking.
 * @param {Object} db - The database connection object.
 * @param {string|null} [comment=null] - An optional comment to add to the booking record.
 * @returns {Promise<boolean>} - True if the update operation was successful, false otherwise.
 * @throws {Error} - Throws an error if the update operation fails.
 */
const updateServiceBookingStatus = async (booking_id, status, db, comment = null, handyman_id, user_id) => {
  // Start a transaction
  const transaction = await db.sequelize.transaction();
  try {
    // Initialize the data to be updated
    const updateInfo = {'booking_status':status};

    // Add comment to updateInfo if provided
    if (comment !== null) updateInfo.comment = comment;

    // Perform the update operation on the booking table
    await db.booking.update(updateInfo, {
      'where':{booking_id},
      transaction
    });

    // Perform the create operation on the chat table if response is true
    await db.chat.create({
      'booking_id':booking_id,
      'handyman_id':handyman_id,
      'user_id':user_id
    }, {transaction});

    // Commit the transaction
    await transaction.commit();

    // Return true to indicate success
    return true;
  } catch (error) {
    // Rollback the transaction
    await transaction.rollback();

    // Throw error for handling by the calling function
    throw error;
  }
};

module.exports = {updateServiceBookingStatus};
