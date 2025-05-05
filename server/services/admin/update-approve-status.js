const model = require('../../models/db-connection');
const {EmailAppNotificationEmitter} = require('../../utils/events/send-email-notification');

const updateApproveStatus = async (handyman_id, type) => {
  try {
    // Initializing entity
    const db = await model.initializeModels();

    let entity;
    let statusfield;
  
    // Dynamically select entity and condition based on type
    switch (type) {
    case 'Certificate':
      entity = db.handymanCertificate;
      statusfield = 'reviewed_status';
      break;
    case 'License':
      entity = db.handymanLicense;
      statusfield = 'reviewed_status';
      break;
    case 'Profile':
      entity = db.handymanInfo;
      statusfield = 'status';
      break;
    default:
      throw {'status':400, 'message':'Invalid type'};
    }
  
    // Fetch the existingDetails based on condition
    const existingDetails = await entity.findOne({
      'where':{'handyman_id':handyman_id}
    });

    // Check if existingDetails exists and its status is 'Pending'
    if (!existingDetails) throw {'status':404, 'message':'Handyman not found'};

    if (existingDetails[statusfield] !== 'Pending') throw {'status':400, 'message':'Only records with status "Pending" can be Approved'};
   
    // Proceed with the update
    await entity.update(
      {
        [statusfield]:'Approved'
      },
      {
        'where':{'handyman_id':handyman_id}
      }
    );
  
    return {'message':`${type} Approved and handyman notified.`};
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error while updating the Approve status', error);
    throw error;
  }
  
};
module.exports={updateApproveStatus};