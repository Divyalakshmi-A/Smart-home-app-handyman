const util = require('../../utils/handyman/store-insurance-details');
const model = require('../../models/db-connection');

/**
 * Create or update a handyman's insurance details.
 */
const createOrUpdateInsurance = async (insuranceFile, insuranceData, handymanId) => {
  let filePath = null;
  try {
    const db = await model.initializeModels();
    const transaction = await db.sequelize.transaction();

    const whereClause = {
      'handyman_id':handymanId
    };

    // Check with insurance id if it is present
    if (insuranceData?.insurance_id) whereClause['insurance_id'] = insuranceData.insurance_id;

    const existingInsuranceDetails = await db.handymanInsurance.findOne({
      'where':whereClause,
      'attributes':['liability_proof_path']
    });

    // Check if the insurance already exists for the handyman
    if (!insuranceData.insurance_id && existingInsuranceDetails) {
      throw {'message':'Insurance already exists for this handyman', 'status':400};
    }

    // Check if the insurance type is valid for this handyman
    if (insuranceData.insurance_id && !existingInsuranceDetails) {
      throw {'message':'Insurance Details not found', 'status':400};
    }

    await util.validateInsuranceType(insuranceData.insurance_type_id, db);
    
    if (insuranceFile) {
      util.validateFileType(insuranceFile);
    }
    
    util.formatDate(insuranceData.issued_date);
    const expiryDate = util.formatDate(insuranceData.expiry_date);
    
    util.validateExpiryDate(expiryDate);
    

    const response = await util.storeHandymanInsuranceDetails(
      insuranceFile,
      insuranceData,
      handymanId,
      db,
      transaction,
      filePath
    );
    
    await transaction.commit();

    
    return response;
  } catch (error) {
    throw error;
  }
};

module.exports = {createOrUpdateInsurance};
