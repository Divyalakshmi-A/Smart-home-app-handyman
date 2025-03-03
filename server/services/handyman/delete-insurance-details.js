const dbmodel = require('../../models/db-connection');
const space = require('../space/space-delete-object');

/**
 * Delete an insurance details for a specific handyman from the database.
 * @param {number} handyman_id - The ID of the handyman whose insurance details are to be deleted.
 * @throws {Error} Throws an error if the deletion fails.
 * @returns {Object} An object containing a success message and the deleted insurance details.
 */
const deleteInsuranceDetails = async (insurance_id, handyman_id) => {
  try {
    const db = await dbmodel.initializeModels();

    // Get insurance details from database
    const insuranceDetails = await db.handymanInsurance.findOne({
      'attributes':['liability_proof_path'],
      'where':{
        'insurance_id':insurance_id,
        'handyman_id':handyman_id
      }
    });
    
    // Throw error if insurance details not found
    if (!insuranceDetails) {
      throw {'status':400, 'message':'Insurance details not found'};
    }
    // Delete insurance file from space
    const deletedInsuranceDetails = await space.deleteObjectFromSpace(insuranceDetails?.liability_proof_path);

    // Throw error if insurance details not deleted
    if (!deletedInsuranceDetails) {
      throw {'status':400, 'message':'Failed to delete insurance details'};
    }

    // Delete insurance details from database
    const response = await db.handymanInsurance.destroy({
      'where':{
        'insurance_id':insurance_id,
        'handyman_id':handyman_id
      }
    });

    return {'message':'Insurance details deleted successfully', response};
  } catch (error) {
    throw error;
  }
};

module.exports = {deleteInsuranceDetails};