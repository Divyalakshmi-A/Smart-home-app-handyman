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
 */
const getInsuranceType = async (db, insuranceTypeId) => {
  try {
    const insuranceType = await db.insuranceType.findOne({
      'where':{'insurance_type_id':insuranceTypeId}
    });

    if (!insuranceType) throwError('Invalid Insurance Type', 404);

    return insuranceType;
  } catch (error) {
    throw error;
  }
};

/**
 * Validates and uploads an insurance file.
 * @param {Object} insuranceFile - Uploaded file object.
 * @param {number} handymanId - Handyman's unique ID.
 * @returns {Promise<string|null>} - The uploaded file path or null if no file is provided.
 */
const uploadInsuranceFile = async (insuranceFile, handymanId) => {
  if (!insuranceFile) return null;
  try {
    const allowedFormats = ['pdf', 'jpg', 'png', 'jpeg'];
    const fileExtension = insuranceFile?.mimetype.split('/')[1];

    if (!allowedFormats.includes(fileExtension)) throwError('Upload only image or PDF files', 400);
    
    insuranceFile.originalname = `${insuranceFile?.originalname.split('.')[0]}-${handymanId}.${fileExtension}`;
    
    return await space.putObjectInSpace(insuranceFile, 'handyman/documents/insurance');
  } catch (error) {
    throw error;
  }
};

/**
 * Validates the expiry and issued dates of the insurance.
 * @param {Date|null} issuedDate - Issued date of the insurance.
 * @param {Date|null} expiryDate - Expiry date of the insurance.
 * @throws {Object} - Throws an error if the insurance is expired or the issued date is after the expiry date.
 * @returns {void} - Returns nothing if validation passes.
 */
const validateInsuranceExpiry = (issuedDate, expiryDate) => {
  if (expiryDate && moment.utc().isAfter(expiryDate)) throwError('Insurance has expired', 400);

  if (issuedDate && expiryDate && issuedDate > expiryDate) throwError('Issued date cannot be after expiry date', 400);
};

/**
 * Retrieves existing insurance details for a given handyman.
 * @param {Object} db - Database instance.
 * @param {number} handymanId - Handyman's unique ID.
 * @param {number} insuranceId - Insurance ID.
 * @returns {Promise<Object|null>} - Returns existing insurance details or null.
 */
const getExistingInsurance = async (db, handymanId, insuranceId) => {
  try {
    return await db.handymanInsurance.findOne({
      'where':{'handyman_id':handymanId, 'insurance_id':insuranceId}
    });
  } catch (error) {
    throw error;
  }
};

/**
 * Ensures a handyman has only one insurance entry per insurance type.
 * @param {Object} db - Database instance.
 * @param {number} handymanId - Handyman's unique ID.
 * @throws {Object} - Throws an error if a duplicate insurance entry exists.
 * @returns {Promise<void>} - Resolves if no duplicate insurance is found.
 */
const checkDuplicateInsurance = async (db, handymanId) => {
  try {
    const existingInsurance = await db.handymanInsurance.findOne({
      'where':{'handyman_id':handymanId}
    });

    if (existingInsurance) throwError('Handyman already has insurance', 400);
  } catch (error) {
    throw error;
  }
};

/**
 * Ensures insurance ID exists for updates or prevents duplicate entries.
 * @param {Object} db - Database instance.
 * @param {Object} insuranceData - Insurance data payload.
 * @param {number} handymanId - Handyman's unique ID.
 * @throws {Object} - Throws an error if insurance ID is missing for an update or a duplicate entry exists.
 * @returns {Promise<void>} - Resolves if validation passes.
 */
const ensureInsuranceIdForUpdate = async (db, insuranceData, handymanId) => {
  try {
    if (!insuranceData.insurance_id) {
      await checkDuplicateInsurance(db, handymanId);
      return;
    }
    const existingInsurance = await getExistingInsurance(db, handymanId, insuranceData.insurance_id);
    if (!existingInsurance) throwError('Insurance entry not found for update', 400);
  } catch (error) {
    throw error;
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
const storeHandymanInsuranceDetails = async (insuranceFile, insuranceData, handymanId, db) => {
  let filePath = null;
  try {
    // Validate insurance type
    await getInsuranceType(db, insuranceData.insurance_type_id);

    // Check if file is required for new entries
    if (!insuranceData.insurance_id && !insuranceFile) throwError('Insurance proof file is required for new entries', 400);
    
    // Upload file if provided
    filePath = await uploadInsuranceFile(insuranceFile, handymanId);

    // Convert dates to UTC format
    const issuedDate = insuranceData.issued_date
      ? moment.utc(insuranceData.issued_date, 'YYYY-MM-DD').toDate()
      : null;
    const expiryDate = insuranceData.expiry_date
      ? moment.utc(insuranceData.expiry_date, 'YYYY-MM-DD').toDate()
      : null;

    // Validate issued and expiry dates
    validateInsuranceExpiry(issuedDate, expiryDate);

    // Ensure no duplicate insurance exists
    await ensureInsuranceIdForUpdate(db, insuranceData, handymanId);

    // Fetch existing insurance details if updating
    const existingInsurance = insuranceData.insurance_id
      ? await getExistingInsurance(db, handymanId, insuranceData.insurance_id)
      : null;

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
  getInsuranceType,
  uploadInsuranceFile,
  validateInsuranceExpiry,
  getExistingInsurance,
  ensureInsuranceIdForUpdate,
  checkDuplicateInsurance
};
