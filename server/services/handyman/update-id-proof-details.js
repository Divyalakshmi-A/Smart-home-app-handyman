const model = require('../../models/db-connection');
const remove = require('../space/space-delete-object');
const utils = require('../../utils/handyman/update-id-proof-details');

/**
 * Updates the identity proof details for a handyman.
 * @param {number} identity_id - The unique ID of the identity Id.
 * @param {number} handyman_id - The unique ID of the handyman Id.
 * @param {string} identity_number - The identity number of the handyman.
 * @param {number} identity_type_id - The unique ID of the identity type.
 * @param {Object} file - The identity proof file to be uploaded.
 * @returns {Object} A success message indicating the identity proof was updated sucessfully.
 * @throws {Object} Throws an error if the identity proof is not found, the file type is invalid, or the database update fails.
 */
const updateIdProofDetails = async (identity_id, handyman_id, identity_number, identity_type_id, file) => {
  try {
    // Initialize database models
    const db = await model.initializeModels();

    /**
     * Fetch identity proof details with selected attributes
     * 'attributres' : fetch specific feild from the table
     * 'include' : fetch data from another table
     * The results are stored in the handymanDetails variable
     * HandymanDetails include status, type, identity_type_id, identity_number, file_path
     */
    const handymanDetails = await db.handymanInfo.findOne({
      'where':{'handyman_id':handyman_id},
      'attributes':['status', 'type'],
      'include':[
        {
          'model':db.handymanIdentity,
          'as':'identityDetails',
          'where':{'identity_id':identity_id},
          'attributes':['identity_type_id', 'identity_number', 'file_path']
        }
      ]
    });

    // Throw error if the identity proof is not found
    if (!handymanDetails) throw {'message':'Identity details not found', 'status':404};

    // Throw error if the identity proof is already verified
    if (handymanDetails?.status === 'Approved') throw {'message':'Identity Proof is already verified', 'status':400};
    
    /**
     * Throw error if the identity type is invalid
     * The results are stored in the identityTypeValidate variable
     * identityTypeValidate include identity_type, type
     * This function returns true if the combination of handyman type and identity type is valid
     */ 
    if (identity_type_id) await utils.identityTypeValidate(handymanDetails.identityDetails.identity_type, handymanDetails.type);

    /**
     * Prepare update object dynamically
     * Update only provided fields
     * The results are stored in the updateData variable
     * updateData include identity_number, identity_type_id, file_path
     */
    const updateData = {};
    if (identity_number) updateData.identity_number = identity_number;
    if (identity_type_id) updateData.identity_type_id = identity_type_id;
    
    /**
     * Both identity_type_id and identity_number remain unchanged, and no new file is uploaded throws error
     * The identity_type_id remains unchanged, no file is uploaded, and identity_number is not provided for update throws error
     * The identity_number remains unchanged, no file is uploaded, and identity_type_id is not provided for update throws error
     * If above any of the conditions are met, throws error
     */
    if (((updateData.identity_type_id === handymanDetails.identityDetails.identity_type_id && updateData.identity_number === handymanDetails.identityDetails.identity_number) && !file)
      || ((updateData.identity_type_id === handymanDetails.identityDetails.identity_type_id && (!file)) 
          && (!updateData.identity_number))
      || (updateData.identity_number === handymanDetails.identityDetails.identity_number && (!file)) 
          && (!updateData.identity_type_id)) 
      throw {'message':'There is no changes to update', 'status':400};

    /**
     * Fileformat function is used to validate file format and upload file to Digital Ocean
     * The results are stored in the identity_file_path variable
     */
    let identity_file_path = null; 
    if (file) { 
      const filevalidate = await utils.storeFileInSpace(file, handyman_id);
      identity_file_path = filevalidate.identity_file_path;
    }
    
    if (file) updateData.file_path = identity_file_path;

    // Throw error if no valid fields are provided
    if (Object.keys(updateData).length === 0) throw {'message':'No valid fields provided for update', 'status':400};
    
    // Update only provided fields
    const response = await db.handymanIdentity.update(updateData, {
      'where':{'identity_id':identity_id, 'handyman_id':handyman_id}
    });
   
    // Throw error if the database update fails
    if (response) {
      // Delete old ID proof file if a new one was uploaded
      if (file && handymanDetails.identityDetails.file_path) await remove.deleteObjectFromSpace(handymanDetails.identityDetails.file_path);
    } else throw {'message':'Failed to update ID proof details', 'status':500};

    return {'message':'ID proof details updated successfully'};

  } catch (error) {
    throw error;
  }
};

module.exports = {updateIdProofDetails};
