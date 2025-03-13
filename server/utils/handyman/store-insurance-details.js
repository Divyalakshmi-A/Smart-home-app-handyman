const moment = require('moment');
const space = require('../../services/space/space-put-object');
const remove = require('../../services/space/space-delete-object');

/**
 * Throws an error with a custom status code.
 * @param {string} message - Error message.
 * @param {number} status - HTTP status code.
 * @throws {Object} - Throws an error object with the provided message and status.
 */
const throwError = (message, status) => {
  throw {message, status};
};

/**
 * Fetches the insurance type from the database.
 * @param {Object} db - Database instance.
 * @param {number} insuranceTypeId - ID of the insurance type.
 * @returns {Promise<Object>} - The insurance type object.
 * @throws {Object} - Throws an error if the insurance type is not found.
 */
const validateInsuranceType = async (db, insuranceTypeId) => {
  try {
    const insuranceType = await db.insuranceType.findOne({
      'where':{'insurance_type_id':insuranceTypeId}
    });

    if (!insuranceType) throwError('Invalid Insurance Type', 404);

    return insuranceType;
  } catch (error) {
    throwError(error.message || 'Failed to validate insurance type', error.status || 500);
  }
};

/**
 * Validates the expiry and issued dates of the insurance.
 * @param {Date|null} issuedDate - Issued date of the insurance.
 * @param {Date|null} expiryDate - Expiry date of the insurance.
 * @throws {Object} - Throws an error if the insurance is expired or issued date is after expiry date.
 */
const validateInsuranceExpiry = (issuedDate, expiryDate) => {
  try {
    if (expiryDate && moment.utc().isAfter(expiryDate)) {
      throwError('Insurance has expired', 400);
    }
    if (issuedDate && expiryDate && issuedDate > expiryDate) {
      throwError('Issued date cannot be after expiry date', 400);
    }
  } catch (error) {
    throwError(error.message || 'Invalid insurance dates', error.status || 500);
  }
};

/**
 * Validates and uploads an insurance file.
 * @param {Object} insuranceFile - Uploaded file object.
 * @param {number} handymanId - Handyman's unique ID.
 * @returns {Promise<string|null>} - The uploaded file path or null if no file is provided.
 * @throws {Object} - Throws an error if the file format is not allowed.
 */
const uploadInsuranceFile = async (insuranceFile, handymanId) => {
  try {
    if (!insuranceFile) return null;

    const fileExtension = insuranceFile?.mimetype?.split('/')[1];
    if (!fileExtension) {
      throwError('Invalid file format', 400);
    }

    // Rename the file for uniqueness
    insuranceFile.originalname = `${insuranceFile?.originalname.split('.')[0]}-${handymanId}.${fileExtension}`;

    return await space.putObjectInSpace(insuranceFile, 'handyman/documents/insurance');
  } catch (error) {
    throwError(error.message || 'Failed to upload insurance file', error.status || 500);
  }
};

/**
 * Ensures a handyman has only one insurance entry per insurance type.
 * @param {Object} db - Database instance.
 * @param {number} handymanId - Handyman's unique ID.
 * @throws {Object} - Throws an error if duplicate insurance exists.
 */
const checkDuplicateInsurance = async (db, handymanId) => {
  try {
    const existingInsurance = await db.handymanInsurance.findOne({
      'where':{'handyman_id':handymanId}
    });

    if (existingInsurance) {
      throwError('Handyman already has insurance', 400);
    }
  } catch (error) {
    throwError(error.message || 'Failed to check duplicate insurance', error.status || 500);
  }
};

/**
 * Ensures insurance ID exists for updates or prevents duplicate entries.
 * If an insurance ID is provided, it checks if it exists.
 * If no insurance ID is provided, it checks for duplicate insurance entries.
 * 
 * @param {Object} db - Database instance.
 * @param {Object} insuranceData - Insurance data payload.
 * @param {number} handymanId - Handyman's unique ID.
 * @throws {Object} - Throws an error if insurance_id is missing for update or duplicate exists.
 */
const ensureInsuranceIdForUpdate = async (db, insuranceData, handymanId) => {
  try {
    const existingInsurance = insuranceData.insurance_id
      ? await db.handymanInsurance.findOne({
        'where':{'handyman_id':handymanId, 'insurance_id':insuranceData.insurance_id}
      })
      : null;

    if (!insuranceData.insurance_id) {
      await checkDuplicateInsurance(db, handymanId);
      return;
    }

    if (!existingInsurance) throwError('Insurance entry not found for update', 400);

    return existingInsurance;
  } catch (error) {
    throwError(error.message || 'Failed to validate insurance ID for update', error.status || 500);
  }
};

/**
 * Stores or updates a handyman's insurance details in the database.
 * @param {Object} insuranceFile - Uploaded file object.
 * @param {Object} insuranceData - Insurance data payload.
 * @param {number} handymanId - Handyman's unique ID.
 * @param {Object} db - Database instance.
 * @returns {Promise<Object>} - Returns stored or updated insurance details.
 * @throws {Object} - Throws an error if the operation fails.
 */
const storeHandymanInsuranceDetails = async (insuranceData, handymanId, db, issuedDate, expiryDate, existingInsurance, insuranceFile) => {
  try {
    let filePath = await uploadInsuranceFile(insuranceFile, handymanId);

    const finalFilePath = filePath || existingInsurance?.liability_proof_path || null;

    // Upsert insurance record
    const handymanInsuranceDetail = await db.handymanInsurance.upsert({
      'insurance_id':insuranceData?.insurance_id || null,
      'insurance_type_id':insuranceData.insurance_type_id,
      'handyman_id':handymanId,
      'policy_number':insuranceData.policy_number,
      'issued_date':issuedDate,
      'expiry_date':expiryDate,
      'liability_proof_path':finalFilePath
    });

    // Remove old file if a new one is uploaded
    if (filePath && existingInsurance?.liability_proof_path) {
      try {
        await remove.deleteObjectFromSpace(existingInsurance.liability_proof_path);
      } catch {
        throwError('Failed to delete old file', 500);
      }
    }

    return {handymanInsuranceDetail, 'filePath':filePath || null};
  } catch (error) {
    throw error;
  }
};

module.exports = {
  storeHandymanInsuranceDetails,
  throwError,
  validateInsuranceType,
  uploadInsuranceFile,
  ensureInsuranceIdForUpdate,
  validateInsuranceExpiry,
  checkDuplicateInsurance
};
