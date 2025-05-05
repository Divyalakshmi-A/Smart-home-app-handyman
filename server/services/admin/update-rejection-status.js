const model = require('../../models/db-connection');

const updateRejectionStatus = async (handymanId, type, rejectionComment) => {
  try {
    // Initialize models
    const db = await model.initializeModels();

    let entity;
    let statusField;

    // Select entity and status field dynamically based on the rejection type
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
      throw {'status':400, 'message':'Invalid type'};
    }

    // Fetch the record using handyman ID
    const handymanDetails = await entity.findOne({
      'where':{'handyman_id':handymanId}
    });

    // Check if record exists
    if (!handymanDetails) throw {'status':404, 'message':'Handyman not found.'};

    // Only allow rejection if the current status is "Pending"
    if (handymanDetails[statusField] !== 'Pending') throw {'status':400, 'message':`Only records with status "Pending" can be rejected. Current status is "${handymanDetails[statusField]}".`};
    

    // Update the record with rejection comment and status
    await entity.update(
      {
        [statusField]:'Rejected'
        // 'rejection_comment':rejectionComment
      },
      {
        'where':{'handyman_id':handymanId}
      }
    );

    return `${type} rejected and handyman notified.`;
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error while updating the rejection status:', error);
    throw error;
  }
};

module.exports = {updateRejectionStatus};
