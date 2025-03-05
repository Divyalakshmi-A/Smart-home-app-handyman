const utils = require('../../utils/common/hash-password');
const crypto = require('crypto');
const space = require('../../services/space/space-put-object');
const remove = require('../../services/space/space-delete-object');

/**
 * Stores handyman details in the database.
 *
 * @param {Object} handymanInfo - Handyman registration details.
 * @param {Object} profilePicture - Profile picture of the handyman.
 * @param {Object} db - Database instance.
 * @param {Object} transaction - Transaction instance for atomic operations.
 * @returns {Promise<Object>} - The created handyman record and file path of the uploaded profile picture.
 * @throws {Error} - Throws error if the handyman already exists or if there is a database error.
 */
const storeHandymanProfileDetails = async (handymanInfo, profilePicture, db, transaction) => {
  try {
    // Check if a handyman with the provided email already exists
    const isHandymanExists = await db.handymanInfo.findOne({
      'where':{'email_id':handymanInfo?.emailId.toLowerCase()}
    });
    if (isHandymanExists) throw {'message':'Handyman already exists with this email Id.', 'status':409};
    let filePath;

    if (profilePicture) {
      // Validate file format (only JPG, PNG, JPEG allowed)
      const isValidFileFormat = profilePicture.mimetype.split('/')[1] === 'jpg' || 'png' || 'jpeg';
      if (!isValidFileFormat) throw {'message':'Upload Image files only', 'status':404};

      // Generate a unique identifier for the filename
      const uniqueId = crypto.randomUUID();

      // Rename file to include handymanId for uniqueness
      profilePicture.originalname = `${profilePicture.originalname.split('.')[0]}-${uniqueId}.${profilePicture.mimetype.split('/')[1]}`;

      // Upload file to Digital Ocean Space and get the file path
      filePath = await space.putObjectInSpace(profilePicture, 'handyman/documents/profile-pictures');
    }

    // Hash the password before storing
    const hashedPassword = await utils.hashPassword(handymanInfo.password);

    // Create handyman record in the database
    const handymanDetail = await db.handymanInfo.create(
      {
        'type':handymanInfo.type,
        'first_name':handymanInfo?.firstName || null,
        'last_name':handymanInfo?.lastName || null,
        'business_name':handymanInfo?.businessName || null,
        'business_type':handymanInfo?.businessType || null,
        'about_me':handymanInfo?.aboutMe,
        'referral_code':handymanInfo?.referralCode || null,
        'email_id':handymanInfo?.emailId.toLowerCase(),
        'password':hashedPassword,
        'contact_number':handymanInfo?.mobileNumber,
        'alternate_contact_number':handymanInfo?.alternateMobileNumber || null,
        'year_of_experience':handymanInfo?.yearsOfExperience,
        'is_background_check':handymanInfo?.isBackgroundCheck,
        'profile_picture_path':filePath ? filePath : null,
        'is_verified':false,
        'is_active':true
      },
      {transaction}
    );

    return {'handymanDetail':handymanDetail, 'filePath':filePath ? filePath : null};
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
    throw {'message':error, 'filePath':filePath};
  }
};

module.exports = {storeHandymanProfileDetails};
