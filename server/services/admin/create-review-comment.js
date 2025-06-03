const dbmodel = require('../../models/db-connection');
const emailNotification = require('../../utils/events/send-email-notification');

/**
 * Creates a review comment and updates the status of the handyman's document (Certificate, License, or Profile).
 *
 * @param {number} handymanId - The ID of the handyman.
 * @param {string} comment - The review comment text.
 * @param {string} type - The type of the document being reviewed ('Certificate', 'License', 'Profile').
 * @returns {Promise<Object>} - Returns a success message on completion.
 * @throws {Object} - Throws error with status and message if operation fails.
 */
const createReviewComment = async (handymanId, comment, type) => {
  let transaction;
  try {
    // Initialize Sequelize models
    const db = await dbmodel.initializeModels();

    // Start a database transaction
    transaction = await db.sequelize.transaction();

    // Initialize variables
    let entity;
    let statusField;
    let include = [];

    // Include handyman profile
    const includesProfile = {
      'model':db.handymanInfo,
      'as':'handyman',
      'attributes':['is_verified']
    };

    /**
     * Determine the target entity and the corresponding status field based on the type.
     */
    switch (type) {
    case 'Certificate':
      entity = db.handymanCertificate;
      statusField = 'reviewed_status';
      include = [includesProfile]; 
      break;
    case 'License':
      entity = db.handymanLicense;
      statusField = 'reviewed_status';
      include = [includesProfile]; 
      break;
    case 'Profile':
      entity = db.handymanInfo;
      statusField = 'status';
      break;
    default:
      throw {'status':400, 'message':'Invalid type'};
    }

    /**
     * Fetch the handyman record to verify existence and status.
     * Ensure the status is "Pending" before proceeding.
     * Ensure the handyman is verified.
     */
    const handymanRecord = await entity.findOne({
      'where':{'handyman_id':handymanId},
      include
    });

    if (!handymanRecord) throw {'status':404, 'message':`Handyman ${type.toLowerCase()} not found.`};

    // Check is_verified properly depending on the type
    const isVerified = type === 'Profile'
      ? handymanRecord.is_verified
      : handymanRecord.handyman?.is_verified;

    // If the handyman is not verified, throw an error
    if (!isVerified) throw {'status':400, 'message':'Handyman is not verified.'};

    // If the status is not "Pending", throw an error
    if (handymanRecord[statusField] !== 'Pending') throw {'status':400, 'message':`Review comment cannot be added as the ${type} is currently in ${handymanRecord[statusField].toLowerCase()} status.`};

    /**
     * Create a review comment record in the database.
     */
    const reviewResponse = await db.reviewComments.create({
      'handyman_id':handymanId,
      comment,
      type
    }, {transaction});

    if (!reviewResponse) throw {'status':400, 'message':'Failed to add review comment.'};

    /**
     * Update the status field of the target entity to 'Reviewed'.
     */
    await entity.update(
      {[statusField]:'Reviewed'},
      {'where':{'handyman_id':handymanId}, transaction}
    );

    /**
     * Fetch handyman details from handymanInfo for email notification.
     */
    const handymanInfo = await db.handymanInfo.findOne({
      'where':{'handyman_id':handymanId},
      'attributes':['first_name', 'last_name', 'email_id', 'type', 'business_name']
    });

    /**
     * Send email notification if email is available.
     * If email is not available, no notification will be sent.
     * Notification will be sent to the handyman's email.
     * 'Certificate', 'License', or 'Profile'
     */
    if (handymanInfo && handymanInfo.email_id) {
      emailNotification.EmailAppNotificationEmitter.emit('start', {
        'handyman_name':handymanInfo.type === 'Individual'
          ? `${handymanInfo.first_name} ${handymanInfo.last_name}`
          : handymanInfo.business_name,
        'from':process.env.SENDER_EMAILID,
        'to':handymanInfo.email_id,
        'templateId':process.env.PROFILE_REVIEWED_TEMPLATEID,
        type,
        'review_comment':comment
      });
    }

    // Commit transaction and return success
    await transaction.commit();
    return {'message':`${type} has been successfully reviewed and notified the handyman.`};
  } catch (error) {
    // Rollback transaction if started
    if (transaction) await transaction.rollback();
    // eslint-disable-next-line no-console
    console.error('Error while creating review comment:', error);
    throw error;
  }
};

module.exports = {createReviewComment};
