const utils = require('./debit-lead-charge');

/**
 * Updates the status of a service booking in the database.
 * @param {string} booking_id - The ID of the booking to be updated.
 * @param {string} status - The new status to set for the booking.
 * @param {Object} db - The database connection object.
 * @param {string|null} [comment=null] - An optional comment to add to the booking record.
 * @param {string} handyman_id - The unique ID of the Handyman.
 * @param {string} user_id - The unique ID of the User.
 * @returns {Promise<Array>} - Returns an array with the number of affected rows.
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
    const response = await db.booking.update(updateInfo, {
      'where':{booking_id},
      transaction
    });

    /**
     * When the booking is accepted:
     * - Create a chat session between the user and handyman.
     * - Deduct the lead charge from the handyman's saved card.
     */
    if (status === 'Accepted') {
      await db.chat.create({'booking_id':booking_id, 'handyman_id':handyman_id, 'user_id':user_id}, {transaction});

      await utils.debitLeadCharge(handyman_id, booking_id, db, transaction);
    }

    // Commit the transaction
    await transaction.commit();

    return response;
  } catch (error) {
    // Rollback the transaction in case of an error
    await transaction.rollback();

    // Throw error for handling by the calling function
    throw error;
  }
};

module.exports = {updateServiceBookingStatus};
