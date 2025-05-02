const dbmodel = require('../../models/db-connection');

const createReviewComment = async (handyman_id, comment, type) => {
  try {
    // Initializing the database models
    const db = await dbmodel.initializeModels();

    // Start a transaction
    const transaction = await db.sequelize.transaction();

    let statusCheck;

    switch (type) {
    case 'Profile':
      statusCheck = await db.handymanInfo.findOne({
        'where':{handyman_id, 'status':'Pending'}
      });
      if (!statusCheck) throw {'status':400, 'message':'Profile status is not pending'};
      break;

    case 'Certificate':
      statusCheck = await db.handymanCertificate.findOne({
        'where':{handyman_id, 'reviewed_status':'Pending'}
      });
      if (!statusCheck) throw {'status':400, 'message':'Certificate status is not pending'};
      break;

    case 'License':
      statusCheck = await db.handymanLicense.findOne({
        'where':{handyman_id, 'reviewed_status':'Pending'}
      });
      if (!statusCheck) throw {'status':400, 'message':'License status is not pending'};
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

    if (!response) throw {'status':400, 'message':'Failed to create review comment'};

    // Update status based on type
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

    // Commit the transaction
    await transaction.commit();
    return {'status':200, 'message':'Review comment created successfully'};
  } catch (err){
    // Rollback the transaction
    await transaction.rollback();
    throw err;
  }
};

module.exports = {createReviewComment};