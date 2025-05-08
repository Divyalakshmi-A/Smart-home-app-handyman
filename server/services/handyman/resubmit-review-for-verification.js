const model = require('../../models/db-connection');
const utils = require('../../utils/handyman/resubmit-review-for-verification');

/**
 * Resubmit review for verification service for updating the status of a handyman's document (Certificate, License, or Profile).
 *
 * @param {number} handymanId - The ID of the handyman whose record is being updated.
 * @param {string} type - The type of document being resubmitted ('Certificate', 'License', or 'Profile').
 * @returns {Promise<Object>} - Returns an object with a message on successful update.
 * @throws {Object} - Throws error with status and message if operation fails.
 */
const resubmitReviewForVerification = async (handymanId, type) => {
  // Initialize Sequelize models from db-connection
  const db = await model.initializeModels();

  // Start a transaction
  const transaction = await db.sequelize.transaction();
  try {
    let entity;
    let statusField;

    // Determine which table and status field to use based on the resubmission document type
    switch (type) {
    case 'Certificate':
      entity = db.handymanCertificate;
      statusField = 'reviewed_status';
      break;
    case 'License':
      entity = db.handymanLicense;
      statusField = 'reviewed_status';
      break;
    case 'Profile':
      entity = db.handymanInfo;
      statusField = 'status';
      break;
    default:
      // If an invalid type is passed, return 400 error
      throw {'status':400, 'message':'Invalid type'};
    }

    // Update the resubmission status for the given entity and type 
    const updateStatusDetail = await utils.updateResubmissionStatusByType(entity, transaction, handymanId, statusField, type);
 
    // Update the 'resubmitted_at' timestamp for the given handyman and type within the current transaction context
    await utils.updateResubmissionDate(type, handymanId, db, transaction);
    
    // Commit the transaction to save all changes
    await transaction.commit();

    return updateStatusDetail;
  } catch (error) {
    // If an error occurs, rollback the transaction.
    await transaction.rollback();

    // eslint-disable-next-line no-console
    console.error('Error while resubmitting:', error);
    throw error;
  }
};

module.exports = {resubmitReviewForVerification};