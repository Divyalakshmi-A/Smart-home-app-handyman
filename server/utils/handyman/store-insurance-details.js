const moment = require('moment');
const space = require('../../services/space/space-put-object');
const remove = require('../../services/space/space-delete-object');

const validateInsuranceType = async (insuranceTypeId, db) => {
  const insuranceType = await db.insuranceType.findOne({
    'where':{'insurance_type_id':insuranceTypeId}
  });

  if (!insuranceType) {
    throw {'message':'Invalid Insurance Type', 'status':404};
  }
};

/**
 * Validate file format (only PDF and images allowed)
 */
const validateFileType = (insuranceFile) => {
  const allowedFormats = ['pdf', 'jpg', 'png', 'jpeg'];
  const fileExtension = insuranceFile?.mimetype.split('/')[1];

  if (!allowedFormats.includes(fileExtension)) {
    throw {'message':'Upload only image or PDF files', 'status':400};
  }
};

/**
 * Validate insurance expiry date
 */
const validateExpiryDate = (expiryDate) => {
  if (expiryDate && moment.utc().isAfter(expiryDate)) {
    throw {'message':'Insurance has expired', 'status':400};
  }
};

/**
 * Format date to UTC
 */
const formatDate = (date) => date ? moment.utc(date, 'YYYY-MM-DD').toDate() : null;

/**
 * Store or update handyman insurance details
 */
const storeHandymanInsuranceDetails = async (insuranceFile, insuranceData, handymanId, db, transaction) => {
  let filePath = null;
  try {
    await validateInsuranceType(insuranceData.insurance_type_id, db);
    
    if (insuranceFile) {
      validateFileType(insuranceFile);
      filePath = await space.putObjectInSpace(insuranceFile, 'handyman/documents/insurance');
    }

    const issuedDate = formatDate(insuranceData.issued_date);
    const expiryDate = formatDate(insuranceData.expiry_date);
    validateExpiryDate(expiryDate);

    const existingInsurance = await db.handymanInsurance.findOne({
      'where':{'handyman_id':handymanId, 'insurance_type_id':insuranceData.insurance_type_id}
    });
    
    const handymanInsuranceDetail = await db.handymanInsurance.upsert(
      {
        'insurance_id':insuranceData?.insurance_id || null,
        'insurance_type_id':insuranceData.insurance_type_id,
        'handyman_id':handymanId,
        'policy_number':insuranceData.policy_number,
        'issued_date':issuedDate,
        'expiry_date':expiryDate,
        'liability_proof_path':filePath || existingInsurance?.liability_proof_path || null
      },
      {transaction}
    );

    return {handymanInsuranceDetail, 'filePath':filePath || null};
  } catch (error) {
    if (filePath) {
      try {
        await remove.deleteObjectFromSpace(filePath);
      } catch (deleteError) {
        // eslint-disable-next-line no-console
        console.error('Failed to delete uploaded file:', deleteError);
      }
    }
    throw error;
  }
};

module.exports = {
  validateInsuranceType,
  validateFileType,
  validateExpiryDate,
  formatDate,
  storeHandymanInsuranceDetails
};