const moment = require('moment');

const space = require('../../services/space/space-put-object');
const remove = require('../../services/space/space-delete-object');

/**
 * Stores or updates a handyman's insurance details in the database.
 * @param {Object} insuranceFile - Uploaded file object.
 * @param {Object} insuranceData - Insurance data payload.
 * @param {number} handymanId - Handyman's unique ID.
 * @param {Object} db - Database instance.
 * @returns {Promise<Object>} - Returns stored or updated insurance details.
 * @throws {Object} - Throws an error if the operation fails.
 */
const storeHandymanInsuranceDetails = async (insuranceFile, insuranceData, handymanId, db) => {
  let filePath = null;
  try {
    if (insuranceFile){
      // Rename file to include handymanId for uniqueness
      insuranceFile.originalname = `${insuranceFile?.originalname.split('.')[0]}-${handymanId}-${moment().format('YYYYMMDD-HHmmss')}.${insuranceFile?.mimetype.split('/')[1]}`;

      // Upload file to Digital Ocean Space and get the file path
      filePath = await space.putObjectInSpace(insuranceFile, 'handyman/documents/insurance');
    }

    // Upsert insurance record
    const handymanInsuranceDetail = await db.handymanInsurance.upsert({
      'insurance_id':insuranceData?.insurance_id || null,
      'insurance_type_id':insuranceData?.insurance_type_id,
      'handyman_id':handymanId,
      'policy_number':insuranceData?.policy_number,
      'issued_date':insuranceData?.issued_date,
      'expiry_date':insuranceData?.expiry_date,
      'liability_proof_path':filePath ? filePath : insuranceData?.liability_proof_path
    });

    return {'handymanInsuranceDetail':handymanInsuranceDetail, 'filePath':filePath ? filePath : null};

  } catch (error) {
    // eslint-disable-next-line no-console
    console.error(error);
    if (filePath) {
      try {
        await remove.deleteObjectFromSpace(filePath);
        // eslint-disable-next-line no-console
        console.log(`File ${filePath} is deleted from S3`);
      } catch (Error) {
        // eslint-disable-next-line no-console
        console.error('Failed to delete uploaded file:', Error);
      }
    }
    throw error;
  }
};

/**
 * Validates the handyman's insurance details, ensuring the insurance type is valid,
 * the uploaded file is in an allowed format, and the insurance dates are correct.
 *
 * @async
 * @function validateInsuranceDetails
 * @param {Object} insuranceFile - The uploaded insurance document.
 * @param {Object} insuranceData - Handyman insurance details.
 * @param {Object} db - The database instance for querying insurance types.
 * @returns {Promise<Object>} Resolves to an object containing insuranceIssuedDate and insuranceExpiryDate.
 * @throws {Object} Throws an error object with a message and status code if validation fails.
 */
const validateInsuranceDetails = async(insuranceFile, insuranceData, db) => {
  try {
    // Validate Government ID type
    const isValidInsuranceType = await db.insuranceType.findOne({'where':{'insurance_type_id':insuranceData?.insurance_type_id}});
    if (!isValidInsuranceType) throw {'message':'Invalid Insurance type', 'status':400};

    if (insuranceFile){
    // Validate file format (only PDF allowed)
      const validFileFormats = ['jpg', 'jpeg', 'png', 'pdf'];
      const isValidFileFormat = validFileFormats.includes(insuranceFile.mimetype.split('/')[1]);

      if (!isValidFileFormat) throw {'message':'Upload Image or pdf files', 'status':400};
    }

    // check if the insurance issued date or expiry date is valid
    if (!moment(insuranceData.issued_date, 'YYYY-MM-DD', true).isValid()) throw {'message':'Invalid Issued date', 'status':400};
    if (!moment(insuranceData.expiry_date, 'YYYY-MM-DD', true).isValid()) throw {'message':'Invalid Expiry date', 'status':400};

    // Convert insurance issued date and expiry date to UTC Date object
    const issued_date = insuranceData.issued_date ? moment.utc(insuranceData.issued_date, 'YYYY-MM-DD').toDate() : null;

    const expiry_date = insuranceData.expiry_date ? moment.utc(insuranceData.expiry_date, 'YYYY-MM-DD').toDate() : null;

    // Check if the insurance expiry date is in the past
    if (issued_date && moment.utc().isAfter(expiry_date)) throw {'message':'Insurance has expired', 'status':400};

    // Check if insurance issued date is valid
    if (issued_date && moment.utc().isBefore(issued_date)) throw {'message':'Insurance issued date is in the future', 'status':400};

    // Check if insurance issued date is after expiry date
    if (issued_date && expiry_date && moment.utc(issued_date).isAfter(expiry_date)) throw {'message':'Insurance expiry date is before issued date', 'status':400};

    return {'issued_date':issued_date, 'expiry_date':expiry_date};
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error validating insurance details: ', error);
    throw error;
  }
};

module.exports = {
  storeHandymanInsuranceDetails,
  validateInsuranceDetails
};
