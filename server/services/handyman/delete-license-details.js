const dbmodel = require('../../models/db-connection');
const space = require('../space/space-delete-object');

/**
 * Deletes license details for a specific handyman from the database.
 * @param {String} handyman_id- The ID of the handyman  used to identify the license details to be deleted.
 * @param {String} license_id- The ID of the license details to be deleted.
 * @throws {Error} Throws an error if the deletion fails.
 * @returns {Object} Returns a success message indicating that the license details deleted sucessfully.
 */
const deleteLicenseDetails = async (license_id, handyman_id) => {
  try {
    const db = await dbmodel.initializeModels();

    // Fetch license details
    const licenseDetails = await db.handymanLicense.findOne({
      'attributes':['license_file_path'],
      'where':{
        'license_id':license_id,
        'handyman_id':handyman_id
      }
    });
    // Throw error if license details not found
    if (!licenseDetails) throw {'status':404, 'message':'License details not found'};

    // Delete license file from space
    await space.deleteObjectFromSpace(licenseDetails?.license_file_path);
    
    // Delete license details from the database
    const response = await db.handymanLicense.destroy({
      'where':{
        'license_id':license_id,
        'handyman_id':handyman_id
      }
    });

    // Throw error if license details not deleted
    if (!response) throw {'status':500, 'message':'Failed to delete license details'};

    return {'message':'License details deleted successfully'};
  } catch (error) {
    throw error;
  }
};

module.exports = {deleteLicenseDetails};

