const moment = require('moment');
const space = require('../../services/space/space-put-object');
const remove = require('../../services/space/space-delete-object');

/**
 * Stores handyman insurance details in the database.
 *
 * @param {Object} insuranceDocument - The uploaded insurance document.
 * @param {Object} handymanInsuranceInfo - Handyman insurance details.
 * @param {String} handymanId - Unique ID of the handyman.
 * @param {Object} db - Database instance.
 * @param {Object} transaction - Transaction instance for atomic operations.
 * @returns {Promise<Object>} - The created handyman record and file path of the uploaded insurance proof document.
 * @throws {Error} - Throws error if the handyman already exists or if there is a database error.
 */
const storeHandymanInsuranceDetails = async (insuranceDocument, handymanInsuranceInfo, handymanId, db, transaction) => {
  let filePath = null;
  try {
    // Validate Insurance Type
    const isValidInsuranceType = await db.insuranceType.findOne({'where':{'insurance_type_id':handymanInsuranceInfo?.insuranceType}});
    if (!isValidInsuranceType) throw {'message':'Invalid Insurance type', 'status':404};

    if (insuranceDocument) {
      // Validate file format (only PDF, JPG, PNG, JPEG allowed)
      const isValidFileFormat = ['pdf', 'jpg', 'png', 'jpeg'].includes(insuranceDocument?.mimetype.split('/')[1]);
      if (!isValidFileFormat) throw {'message':'Upload Image or pdf files', 'status':404};

      // Rename file to include handymanId for uniqueness
      insuranceDocument.originalname = `${insuranceDocument?.originalname.split('.')[0]}-${handymanId}.${insuranceDocument?.mimetype.split('/')[1]}`;

      // Upload file to Digital Ocean Space and get the file path
      filePath = await space.putObjectInSpace(insuranceDocument, 'handyman/documents/insurances');
    }

    // Convert issued date and expiry date to UTC Date object
    const issuedDate = handymanInsuranceInfo.issued_date ? moment.utc(handymanInsuranceInfo.issued_date, 'YYYY-MM-DD').toDate() : null;
    const expiryDate = handymanInsuranceInfo.expiry_date ? moment.utc(handymanInsuranceInfo.expiry_date, 'YYYY-MM-DD').toDate() : null;

    // Check if the insurance expiry date is in the past
    if (expiryDate && moment.utc().isAfter(expiryDate)) throw {'message':'Insurance has expired', 'status':400};

    // Create or update handyman insurance detail in the database
    const handymanInsuranceDetail = await db.handymanInsurance.upsert(
      {
        'insurance_id':handymanInsuranceInfo?.insurance_id || null,
        'insurance_type_id':handymanInsuranceInfo?.insuranceType,
        'policy_number':handymanInsuranceInfo?.policy_number,
        'issued_date':issuedDate,
        'expiry_date':expiryDate,
        'liability_proof_path':filePath ? filePath : handymanInsuranceInfo?.liability_proof_path
      },
      {transaction}
    );

    return {handymanInsuranceDetail, 'filePath':filePath ? filePath : null};
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error(error);
    if (filePath) {
      try {
        await remove.deleteObjectFromSpace(filePath);
        // eslint-disable-next-line no-console
        console.log(`File ${filePath} is deleted from S3`);
      } catch (deleteError) {
        // eslint-disable-next-line no-console
        console.error('Failed to delete uploaded file:', deleteError);
      }
    }
    throw error;
  }
};

module.exports = {storeHandymanInsuranceDetails};
