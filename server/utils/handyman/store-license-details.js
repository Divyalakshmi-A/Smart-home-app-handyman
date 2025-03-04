const space = require('../../services/space/space-put-object');

/**
 * Stores handyman license details in the database.
 *
 * @param {Object} licenseDocument - The uploaded license document.
 * @param {Object} handymanLicenseInfo - Handyman license details.
 * @param {Object} db - Database instance.
 * @param {Object} transaction - Transaction instance for atomic operations.
 * @returns {Promise<Object>} - The created handyman record.
 * @throws {Error} - Throws error if the handyman already exists or if there is a database error.
 */
const storeHandymanLicenseDetails = async (licenseDocument, handymanLicenseInfo, handymanId, db, transaction) => {
  let filePath = null;
  try {

    // Validate Government ID type
    const isValidLicenseType = await db.licenseType.findOne({'where':{'license_type_id':handymanLicenseInfo?.licenseType}});
    if (!isValidLicenseType) throw {'message':'Invalid License type', 'status':404};

    // Validate file format (only PDF allowed)
    const isValidFileFormat = licenseDocument.mimetype.split('/')[1] === 'pdf' || 'jpg' || 'png' || 'jpeg';
    if (!isValidFileFormat) throw {'message':'Upload Image or pdf files', 'status':404};

    // Rename file to include handymanId for uniqueness
    licenseDocument.originalname = `${licenseDocument.originalname.split('.')[0]}-${handymanId}.${licenseDocument.mimetype.split('/')[1]}`;

    // Upload file to Digital Ocean Space and get the file path
    filePath = await space.putObjectInSpace(licenseDocument, 'handyman/documents/licenses');

    // Convert license issued date and expiry date to Date object
    const licenseIssuedDate = handymanLicenseInfo.licenseIssuedDate ? new Date(`${handymanLicenseInfo.licenseIssuedDate  }T00:00:00Z`) : null;

    const licenseExpiryDate = handymanLicenseInfo.licenseExpiryDate ? new Date(`${handymanLicenseInfo.licenseExpiryDate  }T00:00:00Z`) : null;

    // Check if the license expiry date is in the past
    if (licenseExpiryDate && new Date().toISOString() > licenseExpiryDate.toISOString()) throw {'message':'License has expired', 'status':400};

    // Create handyman license detail in the database
    const handymanLicenseDetail = await db.handymanLicense.create(
      {
        'license_type_id':handymanLicenseInfo?.licenseType,
        'handyman_id':handymanId,
        'license_number':handymanLicenseInfo?.licenseNumber,
        'license_issued_date':licenseIssuedDate,
        'license_expiry_date':licenseExpiryDate,
        'license_file_path':filePath,
        'is_verified':false
      },
      {transaction}
    );

    return {'handymanLicenseDetail':handymanLicenseDetail, 'filePath':filePath? filePath : null};

  } catch (error) {
    // eslint-disable-next-line no-console
    console.error(error);
    throw {'message':error, 'filePath':filePath};
  }
};

module.exports = {storeHandymanLicenseDetails};
