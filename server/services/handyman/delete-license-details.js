const dbmodel = require('../../models/db-connection');
const space = require('../space/space-delete-object');

/**
 * Deletes license details for a specific handyman from the database.
 * @param {String} handyman_id - The ID of the handyman whose license details are to be deleted.
 * @throws {Error} Throws an error if the deletion fails.
 * @returns {Object} An object containing a success message and the deleted license details.
 */
const deleteLicenseDetails = async (license_id, handyman_id) => {
  try {
    const db = await dbmodel.initializeModels();

    // Fetch license file path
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
    const deletedLicenseDetails = await space.deleteObjectFromSpace(licenseDetails?.license_file_path);

    // Throw error if license details not deleted
    if (!deletedLicenseDetails) throw {'status':500, 'message':'Failed to delete license details'};

    // Delete license details from the database
    const response = await db.handymanLicense.destroy({
      'where':{
        'license_id':license_id,
        'handyman_id':handyman_id
      }
    });

    if (!response) throw {'status':500, 'message':'Failed to delete license details'};

    return 'License details deleted successfully';
  } catch (error) {
    throw error;
  }
};

module.exports = {deleteLicenseDetails};