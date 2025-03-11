const model = require('../../models/db-connection');
const utils = require('../../utils/handyman/store-insurance-details');
const remove = require('../../services/space/space-delete-object');

/**
 * Create or update a handyman's insurance details.
 * @param {Object} insuranceFileDocument - Insurance file document in object format.
 * @param {Object} handymanInsuranceInfo - Details of the handyman insurance, including policy number, issue date, expiry date.
 * @param {Object} handymanId - The ID of the handyman.
 * @returns {Promise<Object>} A message indicating success or failure.
 * @throws {Error} Throws an error if the operation fails.
 */
const createOrUpdateInsurance = async (insuranceFileDocument, handymanInsuranceInfo, handymanId) => {
  const db = await model.initializeModels();
  const transaction = await db.sequelize.transaction();

  try {
    const whereClause = {'handyman_id':handymanId};
    if (handymanInsuranceInfo?.insurance_id) whereClause['insurance_id'] = handymanInsuranceInfo.insurance_id;

    const existingInsuranceDetails = await db.handymanInsurance.findOne({
      'where':whereClause,
      'attributes':['liability_proof_path']
    });

    if (!handymanInsuranceInfo.insurance_id && existingInsuranceDetails) {
      throw {'message':'Insurance already exists for this handyman', 'status':400};
    }

    if (handymanInsuranceInfo.insurance_id && !existingInsuranceDetails) {
      throw {'message':'Insurance details not found', 'status':400};
    }

    if (!insuranceFileDocument) {
      handymanInsuranceInfo['liability_proof_path'] = existingInsuranceDetails?.liability_proof_path;
    }

    const response = await utils.storeHandymanInsuranceDetails(insuranceFileDocument, handymanInsuranceInfo, handymanId, db, transaction);
    await transaction.commit();

    if (handymanInsuranceInfo.insurance_id && response.handymanInsuranceDetail) {
      if (insuranceFileDocument) {
        try {
          await remove.deleteObjectFromSpace(existingInsuranceDetails.liability_proof_path);
          // eslint-disable-next-line no-console
          console.log(`File ${existingInsuranceDetails.liability_proof_path} deleted from S3`);
        } catch (deleteError) {
          // eslint-disable-next-line no-console
          console.error('Failed to delete uploaded file:', deleteError);
        }
      }
      return {'message':'Insurance details updated successfully', 'status':200};
    } else if (response.handymanInsuranceDetail) {
      return {'message':'Insurance details added successfully', 'status':200};
    } else {
      throw {'message':'Failed to update insurance details', 'status':400};
    }
  } catch (error) {
    await transaction.rollback();
    // eslint-disable-next-line no-console
    console.error('Error while creating or updating handyman insurance details:', error);
    throw error;
  }
};

module.exports = {createOrUpdateInsurance};
