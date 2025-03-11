const moment = require('moment');
const space = require('../../services/space/space-put-object');

/**
 * Stores handyman insurance details in the database.
 */
const storeHandymanInsuranceDetails = async (insuranceFile, insuranceData, handymanId, db, transaction) => {
  let filePath = null;
  try {
    const insuranceType = await db.insuranceType.findOne({'where':{'insurance_type_id':insuranceData.insurance_type_id}});
    if (!insuranceType) throw {'message':'Invalid Insurance Type', 'status':404};

    if (insuranceFile) {
      const isValidFile = ['pdf', 'jpg', 'png', 'jpeg'].includes(insuranceFile?.mimetype.split('/')[1]);
      if (!isValidFile) throw {'message':'Invalid file format', 'status':400};

      insuranceFile.originalname = `${insuranceFile?.originalname.split('.')[0]}-${handymanId}.${insuranceFile?.mimetype.split('/')[1]}`;
      filePath = await space.putObjectInSpace(insuranceFile, 'handyman/documents/insurances');
    }

    const issuedDate = insuranceData.issued_date ? moment.utc(insuranceData.issued_date, 'YYYY-MM-DD').toDate() : null;
    const expiryDate = insuranceData.expiry_date ? moment.utc(insuranceData.expiry_date, 'YYYY-MM-DD').toDate() : null;

    if (expiryDate && moment.utc().isAfter(expiryDate)) {
      throw {'message':'Insurance has expired', 'status':400};
    }

    const insuranceDetails = await db.handymanInsurance.create(
      {
        'handyman_id':handymanId,
        'insurance_type_id':insuranceData.insurance_type_id,
        'policy_number':insuranceData.policy_number,
        'issued_date':issuedDate,
        'expiry_date':expiryDate,
        'liability_proof_path':filePath || null
      },
      {transaction}
    );

    return {insuranceDetails, 'filePath':filePath || null};
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error(error);
    throw error;
  }
};

module.exports = {storeHandymanInsuranceDetails};
