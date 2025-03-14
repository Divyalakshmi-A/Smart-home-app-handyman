const model = require('../../models/db-connection');

const utils = require('../../utils/handyman/store-insurance-details');
const remove = require('../../services/space/space-delete-object');

/**
 * Creates or updates a handyman's insurance details.
 * 
 * This function validates and processes the insurance details, ensuring that only one insurance entry 
 * exists per handyman. It also checks for duplicate entries and verifies that insurance dates are valid.
 * 
 * @param {Object} insuranceFile - The uploaded insurance file (optional) while updating.
 * @param {Object} insuranceData - The insurance details, including type, policy number, and dates.
 * @param {number} handymanId - The unique ID of the handyman.
 * @returns {Promise<Object>} - A response object containing a message and status code.
 * @throws {Object} - Throws an error if the operation fails.
 */
const createOrUpdateInsurance = async (insuranceFile, insuranceData, handymanId) => {
  try {
    
    // Initialize database models
    const db = await model.initializeModels();

    const whereClause = {
      'handyman_id':handymanId
    };

    // Check with Insurance id if it is present
    if (insuranceData?.insurance_id) whereClause['insurance_id'] = insuranceData.insurance_id;

    const existingInsuranceDetails =  await db.handymanInsurance.findOne({
      'where':whereClause,
      'attributes':['liability_proof_path']
    });

    // Check if the Insurance already exists for the handyman
    if (!insuranceData.insurance_id && existingInsuranceDetails) throw {'message':'Insurance already exists for this handyman', 'status':400};

    // Check if the insurance type is valid for this handyman
    if (insuranceData.insurance_id && !existingInsuranceDetails) throw {'message':'Insurance entry not found for update', 'status':400};
 
    // Include the existing Insurance file path if the license file is not uploaded
    if (!insuranceFile) insuranceData['liability_proof_path'] = existingInsuranceDetails?.liability_proof_path;

    const response = await utils.storeHandymanInsuranceDetails(insuranceFile, insuranceData, handymanId, db);

    if (insuranceData.insurance_id && response.handymanInsuranceDetail){
    
      // Check if the Insurance file is uploaded
      if (insuranceFile){
        // Delete the existing Insurance file from Digital Ocean Space
        try {
          await remove.deleteObjectFromSpace(existingInsuranceDetails.liability_proof_path);
          // eslint-disable-next-line no-console
          console.log(`File ${existingInsuranceDetails.liability_proof_path} is deleted from S3`);
        } catch (deleteError) {
          // eslint-disable-next-line no-console
          console.error('Failed to delete uploaded file:', deleteError);
        }
      }
      return {'message':'Insurance Details updated successfully', 'status':200};

    } else if (response.handymanInsuranceDetail)  return {'message':'Insurance Details Added successfully', 'status':200};
    else throw {'message':'Failed to update Insurance details', 'status':400};

  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error occurs while create or updating Insurance ', error);
    throw error;
  }
};

module.exports = {createOrUpdateInsurance};
