const model = require('../../models/db-connection');
const utils = require('../../utils/handyman/store-insurance-details');

/**
 * Create or update a handyman's insurance details.
 */
const createOrUpdateInsurance = async (insuranceFile, insuranceData, handymanId) => {
  const db = await model.initializeModels();
  const transaction = await db.sequelize.transaction();

  try {
    const response = await utils.storeHandymanInsuranceDetails(insuranceFile, insuranceData, handymanId, db, transaction);
    await transaction.commit();

    if (response.handymanInsuranceDetail) {
      return {'message':'Insurance details saved successfully', 'status':201};
    } else {
      throw {'message':'Failed to save insurance details', 'status':400};
    }
  } catch (error) {
    await transaction.rollback();
    // eslint-disable-next-line no-console
    console.log(error);
    // eslint-disable-next-line no-console
    console.error('Error:', error);
    throw error;
  }
};

module.exports = {createOrUpdateInsurance};
