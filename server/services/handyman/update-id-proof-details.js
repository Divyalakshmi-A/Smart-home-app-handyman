const model = require('../../models/db-connection');
const space = require('../space/space-put-object');
const remove = require('../space/space-delete-object');


const updateIdProofDetails = async (handyman_id, updateIdProofDetails, file) => {
  try {

    const db = await model.initializeModels();

    // Update the handyman's ID proof details in the database
    const licenseApproved = db.handymanInfo.findOne({
      'where':{'handyman_id':handyman_id},
      'attributes':['is_verified']
    });

    if (licenseApproved.is_verified === true) throw {'message':'License already verified', 'status':400};

    if (file) {
      const allowedFormats = ['jpg', 'jpeg', 'png'];
      const fileExtension = file.mimetype.split('/')[1].toLowerCase();
      if (!allowedFormats.includes(fileExtension)) throw {'message':'Invalid file format', 'status':400};

      // Delete old profile picture if exists
      const oldIdProof = await db.handymanInfo.findOne({
        'where':{'handyman_id':handyman_id},
        'attributes':['file_path']
      });

      if (oldIdProof.file_path) {
        await remove(oldIdProof.file_path);
      }

      // Rename file for uniqueness
      file.originalname = `${handyman_id}-${file.originalname}`;

      // Upload new file to space
      const key = await space.putObjectInSpace(file, handyman_id);
      updateIdProofDetails.file_path = key;
    }

    await db.handymanInfo.update(updateIdProofDetails, {
      'where':{'handyman_id':handyman_id}
    });

    awi

    return {'message':'ID proof details updated successfully', 'status':200};

  } catch (error) {
    throw error;    
  }
};

module.exports = updateIdProofDetails;