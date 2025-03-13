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

    const isValidInsuranceType = await db.insuranceType.findOne({'where':{'insurance_type_id':insuranceData?.insurance_type_id}});

    if (!isValidInsuranceType) throw {'message':'Invalid License type', 'status':404};

    if (insuranceFile){
      // Validate file format (only PDF allowed)
      const isValidFileFormat = insuranceFile?.mimetype.split('/')[1] === 'pdf' || 'jpg' || 'png' || 'jpeg';

      if (!isValidFileFormat) throw {'message':'Upload Image or pdf files', 'status':404};
    
      // Rename file to include handymanId for uniqueness
      insuranceFile.originalname = `${insuranceFile?.originalname.split('.')[0]}-${handymanId}.${insuranceFile?.mimetype.split('/')[1]}`;
    
      // Upload file to Digital Ocean Space and get the file path
      filePath = await space.putObjectInSpace(insuranceFile, 'handyman/documents/insurance');
    }

    const IssuedDate = insuranceData.issued_date ? moment.utc(insuranceData.issued_date, 'YYYY-MM-DD').toDate() : null;
    
    const ExpiryDate = insuranceData.expiry_date ? moment.utc(insuranceData.expiry_date, 'YYYY-MM-DD').toDate() : null;
    
    // Check if the license expiry date is in the past
    if (ExpiryDate && moment.utc().isAfter(ExpiryDate)) throw {'message':'License has expired', 'status':400};

    // Upsert insurance record
    const handymanInsuranceDetail = await db.handymanInsurance.upsert({
      'insurance_id':insuranceData?.insurance_id || null,
      'insurance_type_id':insuranceData?.insurance_type_id,
      'handyman_id':handymanId,
      'policy_number':insuranceData?.policy_number,
      'issued_date':IssuedDate,
      'expiry_date':ExpiryDate,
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
      } catch (deleteError) {
        // eslint-disable-next-line no-console
        console.error('Failed to delete uploaded file:', deleteError);
        throw deleteError;
      }
    }
    throw error;
  }
};

module.exports = {
  storeHandymanInsuranceDetails
};
