const dbmodel = require('../../models/db-connection');
const emailNotification = require('../../utils/events/send-email-notification');

/**
 * Create a review comment and update the status according to the review type
 * @param {number} handyman_id - The unique ID of the Handyman
 * @param {String} comment - The review comment
 * @param {String} type - The type of the review
 * @returns {Object} - Returns an success message
 */
const createReviewComment = async (handyman_id, comment, type) => {
  let transaction;
  try {
    // Initializing the database models
    const db = await dbmodel.initializeModels();

    // Start a transaction
    transaction = await db.sequelize.transaction();

    // Initialize variables
    let statusCheck;

    // Initialize variables
    let handymanCheck;

    /**
     * Switch case to check the handyman existence
     * @type {string} - The type of the review
     * To check the existence of the handyman profile, certificate, or license
     * If the handyman is not found then throw an error
     */
    switch (type) {
    case 'Profile':
      handymanCheck = await db.handymanInfo.findOne({
        'where':{handyman_id}
      });
      if (!handymanCheck) throw {'status':400, 'message':'Handyman profile is not found'};
      break;
  
    case 'Certificate':
      handymanCheck = await db.handymanCertificate.findOne({
        'where':{handyman_id}
      });
      if (!handymanCheck) throw {'status':400, 'message':'Handyman certificate is not found'};
      break;
  
    case 'License':
      handymanCheck = await db.handymanLicense.findOne({
        'where':{handyman_id}
      });
      if (!handymanCheck) throw {'status':400, 'message':'Handyman license is not found'};
      break;
  
    default:
      throw {'status':400, 'message':'Invalid type'};
    }

    /**
     * Switch case to check the status of the review
     * @type {string} - The type of the review
     * To check the status of the review is pending or not
     * If the status is not pending then throw an error
     */
    switch (type) {
    case 'Profile':
      statusCheck = await db.handymanInfo.findOne({
        'where':{handyman_id, 'status':'Pending'}
      });
      if (!statusCheck) throw {'status':400, 'message':'Handyman profile is not in pending status'};
      break;

    case 'Certificate':
      statusCheck = await db.handymanCertificate.findOne({
        'where':{handyman_id, 'reviewed_status':'Pending'}
      });
      if (!statusCheck) throw {'status':400, 'message':'Handyman certificate is not in pending status'};
      break;

    case 'License':
      statusCheck = await db.handymanLicense.findOne({
        'where':{handyman_id, 'reviewed_status':'Pending'}
      });
      if (!statusCheck) throw {'status':400, 'message':'Handyman license is not in pending status'};
      break;

    default:
      throw {'status':400, 'message':'Invalid type'};
    }

    // Create the review comment
    const response = await db.reviewComments.create({
      handyman_id,
      comment,
      type
    }, {transaction});

    // Throw an error if the review comment is not created
    if (!response) throw {'status':400, 'message':'Failed to add review comment'};

    /**
     * Switch case to update the status of the review
     * @type {string} - The type of the review  
     * To update the status of the review
     */
    switch (type) {
    case 'Profile':
      await db.handymanInfo.update(
        {'status':'Reviewed'},
        {'where':{handyman_id}, transaction}
      );
      break;

    case 'Certificate':
      await db.handymanCertificate.update(
        {'reviewed_status':'Reviewed'},
        {'where':{handyman_id}, transaction}
      );
      break;

    case 'License':
      await db.handymanLicense.update(
        {'reviewed_status':'Reviewed'},
        {'where':{handyman_id}, transaction}
      );
      break;

    default:
      throw {'status':400, 'message':'Invalid type'};
    }

    // Fetch handyman's emailId,name,type and business_name from handymanInfo for email notification
    const handymanInfo = await db.handymanInfo.findOne({
      'where':{'handyman_id':handyman_id},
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
      emailNotification.EmailAppNotificationEmitter.emit('start', {
        'handyman_name':handymanInfo.type === 'Individual' ? `${handymanInfo.first_name} ${handymanInfo.last_name}` : handymanInfo.business_name,
        'type':type,
        'from':process.env.SENDER_EMAILID,
        'to':handymanInfo.email_id,
        'templateId':process.env.PROFILE_REVIEWED_TEMPLATEID,
        'review_comment':comment
      });
    } 
    
    // Commit the transaction
    await transaction.commit();
    return {'status':200, 'message':'Review comment has been  added successfully and notified the handyman'};
  } catch (err){
    // Rollback only if transaction was started
    if (transaction) await transaction.rollback();
    throw err;
  }
};

module.exports = {createReviewComment};