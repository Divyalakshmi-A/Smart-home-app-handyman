const model = require('../../models/db-connection');
const emailNotification = require('../../utils/events/send-email-notification');

/**
 * Updates the Approve status of a handyman's document (Certificate, License, or Profile).
 *
 * @param {number} handymanId - The ID of the handyman whose record is being updated.
 * @param {string} type - The type of document to approve ('Certificate', 'License', or 'Profile').
 * @returns {Promise<Object>} - Returns an object with a message on successfull update.
 * @throws {Object} - Throws error with status and message if operation fails.
 */
const updateApproveStatus = async (handyman_id, type) => {
  try {
    // Initialize Sequelize models from db-connection
    const db = await model.initializeModels();

    let entity, statusfield, handymanCheck, statusCheck;
    
    /**
     * Determine which table and status field to use based on the Approval type.
     * - handymanCertificate: use 'reviewed_status'
     * - handymanLicense: use 'reviewed_status'
     * - handymanInfo: use 'status'
     * Validates the handyman entity (Profile, Certificate, or License) by type.
     * Sets the entity and status field, checks existence, and ensures status is 'Pending'.
     * Throws 400 error if not found or not in 'Pending' status.
     */
    switch (type) {
    case 'Certificate':
      entity = db.handymanCertificate;
      statusfield = 'reviewed_status';
      statusCheck = await db.handymanCertificate.findOne({
        'where':{handyman_id, 'reviewed_status':'Pending'

        }});
      handymanCheck = await db.handymanCertificate.findOne({
        'where':{handyman_id}
      });
      if (!handymanCheck) throw {'status':400, 'message':'Handyman certificate not found'};
      if (!statusCheck) throw {'status':400, 'message':'Handyman certificate not in pending status'};
      break;

    case 'License':
      entity = db.handymanLicense;
      statusfield = 'reviewed_status';
      statusCheck = await db.handymanLicense.findOne({
        'where':{handyman_id, 'reviewed_status':'Pending'}
      });
      handymanCheck = await db.handymanLicense.findOne({
        'where':{handyman_id}
      });
      if (!handymanCheck) throw {'status':400, 'message':'Handyman license not found'};
      if (!statusCheck) throw {'status':400, 'message':'Handyman license not in pending status'};
      break;

    case 'Profile':
      entity = db.handymanInfo;
      statusfield = 'status';
      statusCheck = await db.handymanInfo.findOne({
        'where':{handyman_id, 'status':'Pending'}
      });
      handymanCheck = await db.handymanInfo.findOne({
        'where':{handyman_id}
      });
      if (!handymanCheck) throw {'status':400, 'message':'Handyman profile not found'};
      if (!statusCheck) throw {'status':400, 'message':'Handyman profile not in pending status'};
      break;

    default:
      throw {'status':400, 'message':'Invalid type'};
    }
   
    /**
     * Update the record by:
     * - Setting the status to 'Approved'
     * - Adding the rejection comment
     */
    await entity.update(
      {
        [statusfield]:'Approved'
      },
      {
        'where':{'handyman_id':handyman_id}
      }
    );

    // Fetch handyman's email_id, first_name, last_name, type and business_name from handymanInfo for email notification
    const handymanInfo = await db.handymanInfo.findOne({
      'where':{'handyman_id':handyman_id},
      'attributes':['first_name', 'email_id', 'last_name', 'type', 'business_name']
    });
    
    let template;

    // Check if the handyman's email exists before sending a notification
    if (handymanInfo?.email_id) {
      /**
        *  Select the appropriate email template ID based on the type of approval
        *  Each type (Certificate, License, Profile) has a different template for the email
        */
      switch (type) {
      case 'Certificate':
        template = process.env.CERTIFICATE_APPROVED_TEMPLATEID;
        break;
      case 'License':
        template = process.env.LICENSE_APPROVED_TEMPLATEID;
        break;
      case 'Profile':
        template = process.env.PROFILE_APPROVED_TEMPLATEID;
        break;
      default:
        throw {'status':400, 'message':'Invalid type template'};
      }

      /**
        * Send approval email notification to the handyman based on the type of approval.
        * Uses an event emitter to trigger background email service with the appropriate template.
        * Based on the handyman type, it sends either the first and last name or the business name.
        */
      emailNotification.EmailAppNotificationEmitter.emit('start', {
        'from':process.env.SENDER_EMAILID,
        'to':handymanInfo.email_id,
        'templateId':template,
        'handyman_name':handymanInfo.type === 'individual' ? `${handymanInfo.first_name} ${handymanInfo.last_name}` : handymanInfo.business_name
      });
    }
       
    return {'message':`${type} has been Approved Successfully and notified the handyman.`};
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error while updating the Approve status', error);
    throw error;
  }
};

module.exports={updateApproveStatus};