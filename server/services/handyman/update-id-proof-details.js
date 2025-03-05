const crypto = require('crypto'); 
const model = require('../../models/db-connection');
const space = require('../space/space-put-object');
const remove = require('../space/space-delete-object');

const updateIdProofDetails = async (identity_id, handyman_id, identity_number, identity_type_id, file) => {
  try {
    const db = await model.initializeModels();

    // Check if handyman's ID proof is already verified
    const hanymanDetails = await db.handymanInfo.findOne({
      'where':{'handyman_id':handyman_id},
      'attributes':['status', 'type']
    });

    if (!hanymanDetails) throw {'message':'Identity details  not found', 'status':404};


    if (hanymanDetails?.status === 'Approved') throw {'message':'Identity Proof is already verified', 'status':400};

    const identityType = await db.identityType.findOne({
      'where':{'identity_type_id':identity_type_id},
      'attributes':['identity_type']
    });

    if (!identityType) throw {'message':'Invalid identity type', 'status':400};

    if ((!hanymanDetails.type === 'Business' && !identityType.identity_type === 'Employer Identification Number (EIN)') 
      || (!handymanDetails.type === 'Individual' && identityType.identity_type === 'Employer Identification Number (EIN)')) 
      throw {'message':'Invalid combination of handyman type and identity type', 'status':400};


    if (!file) throw {'message':'File is required', 'status':400}; 

    // Fetch existing file path
    let  oldIdProof = await db.handymanIdentity.findOne({
      'where':{'identity_id':identity_id, 'handyman_id':handyman_id},
      'attributes':['file_path']
    });

    if (!oldIdProof) throw {'message':'ID proof not found', 'status':404};

    const allowedFormats = ['jpg', 'jpeg', 'png', 'pdf'];
    const fileExtension = file.mimetype.split('/')[1].toLowerCase();
    if (!allowedFormats.includes(fileExtension)) {
      throw {'message':'Invalid file format', 'status':400};
    }
      
    // Generate a cryptographic unique filename
    const uniqueFilename = `${handyman_id}-${crypto.randomUUID()}.${fileExtension}`;

    // Upload new file
    const identity_file_path = await space.putObjectInSpace(file, `/handyman/documents/government-id-proof/${uniqueFilename}`);

    if (!identity_file_path) {
      throw {'message':'Failed to upload file', 'status':500};
    }

    const response = await db.handymanIdentity.update(
      {
        'identity_number':identity_number,
        'identity_type_id':identity_type_id,
        'file_path':identity_file_path 
      },
      {
        'where':{'identity_id':identity_id, 'handyman_id':handyman_id}
      }
    );

    if (response) {
      // Delete old ID proof file if it exists
      if (oldIdProof?.file_path) {
        await remove.deleteObjectFromSpace(oldIdProof.file_path);
      }
    } else {
      throw {'message':'Failed to update ID proof details', 'status':500};
    }

    return {'message':'ID proof details updated successfully', 'status':200};
  } catch (error) {
    throw error;
  }
};

module.exports = updateIdProofDetails;
