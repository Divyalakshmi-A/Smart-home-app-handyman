const model = require('../../models/db-connection');
const {EmailAppNotificationEmitter} = require('../../utils/events/send-email-notification');

/**
 * Updates the rejection status of a handyman's document (Certificate, License, or Profile).
 *
 * @param {number} handymanId - The ID of the handyman whose record is being updated.
 * @param {string} type - The type of document to reject ('Certificate', 'License', or 'Profile').
 * @param {string} rejectionComment - The comment explaining the reason for rejection.
 * @returns {Promise<Object>} - Returns an object with a message on successful update.
 * @throws {Object} - Throws error with status and message if operation fails.
 */
const updateRejectionStatus = async (handymanId, type, rejectionComment) => {
  try {
    // Initialize Sequelize models from db-connection
    const db = await model.initializeModels();

    let entity;
    let statusField;

    /**
     * Determine which table and status field to use based on the rejection type.
     * - handymanCertificate: use 'reviewed_status'
     * - handymanLicense: use 'reviewed_status'
     * - handymanInfo: use 'status'
     */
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

    /**
     * Fetch the handyman record from the appropriate table using handyman_id.
     * This checks if the record exists before trying to update it.
     */
    const handymanDetails = await entity.findOne({
      'where':{'handyman_id':handymanId}
    });

    // If no matching record is found, throw a 404 error
    if (!handymanDetails) throw {'status':404, 'message':'Handyman not found.'};

    /**
     * Only allow rejection if the current status is "Pending".
     * Prevents overwriting already reviewed statuses.
     */
    if (handymanDetails[statusField] !== 'Pending') throw {'status':400, 'message':`Only records with status "Pending" can be rejected. Current status is "${handymanDetails[statusField]}".`};
  
    /**
     * Update the record by:
     * - Setting the status to 'Rejected'
     * - Adding the rejection comment
     */
    await entity.update(
      {
        [statusField]:'Rejected',
        'rejection_comment':rejectionComment
      },
      {
        'where':{'handyman_id':handymanId}
      }
    );
    
    // Fetch handyman's emailId,name,type and business_name from handymanInfo for email notification
    const handymanInfo = await db.handymanInfo.findOne({
      'where':{'handyman_id':handymanId},
      'attributes':['first_name', 'last_name', 'email_id', 'type', 'business_name']
    });
    
    /**
     * If handyman information and email ID are available,
     * this block triggers an email notification using the EmailAppNotificationEmitter.
     * It dynamically sets the handyman's name based on whether the type is 'Individual' or a business.
     * Uses the environment variables for sender email and email template ID.
     * Passes the type and rejection comment to the email payload.
     */
    if (handymanInfo && handymanInfo.email_id) {
      // Trigger email notification
      EmailAppNotificationEmitter.emit('start', {
        'handyman_name':handymanInfo.type === 'Individual' ? `${handymanInfo.first_name} ${handymanInfo.last_name}` : handymanInfo.business_name,
        'from':process.env.SENDER_EMAILID,
        'to':handymanInfo.email_id,
        'templateId':process.env.DOCUMENT_REJECTION_TEMPLATEID,
        type,
        'rejection_comment':rejectionComment
      });
    }

    // Return success response message
    return {'message':`${type} has been rejected and notify the handyman.`};
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error while updating the rejection status:', error);
    throw error;
  }
};

module.exports = {updateRejectionStatus};
