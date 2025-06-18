const utils = require('../common/hash-password');
const crypto = require('crypto');
const space = require('../../services/space/space-put-object');
const remove = require('../../services/space/space-delete-object');
const ROOT = process.env.NODE_ENV === 'DEV' ? `${process.env.SPACE_ROOT_FOLDER}-dev` : process.env.SPACE_ROOT_FOLDER;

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
  let filePath = null;
  try {

    if (profilePicture) {
      // Generate a unique identifier for the filename
      const uniqueId = crypto.randomUUID();

      // Rename file to include handymanId for uniqueness
      profilePicture.originalname = `${profilePicture.originalname.split('.')[0]}-${uniqueId}.${profilePicture.mimetype.split('/')[1]}`;

      // Upload file to Digital Ocean Space and get the file path
      filePath = await space.putObjectInSpace(profilePicture, 'handyman/profile-pictures');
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
        'profile_picture_path':filePath ? filePath : `${ROOT}/handyman/profile-pictures/default_pfp.jpg`,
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
    throw error;
  }
};

/**
 * Validates the handyman's profile details, ensuring the email is unique and the profile picture has a valid format.
 *
 * @async
 * @function validateHandymanProfileDetails
 * @param {Object} handymanInfo - The information provided by the handyman during profile creation.
 * @param {Object} profilePicture - The uploaded profile picture file.
 * @param {Object} db - The database instance for querying existing handyman data.
 * @returns {Promise<boolean>} Resolves to true if validation is successful.
 * @throws {Object} Throws an error object with a message and status code if validation fails.
 */
const validateHandymanProfileDetails = async(handymanInfo, profilePicture, db) => {
  try {
    // Check if a handyman with the provided email already exists
    const isHandymanExists = await db.handymanInfo.findOne({
      'attribute':['is_active'],
      'where':{'email_id':handymanInfo?.emailId.toLowerCase()}
    });

    const isActiveHandyman = isHandymanExists?.is_active;

    if (isActiveHandyman === true) throw {'message':'Handyman already exists with this email Id.', 'status':409};
    else if (isActiveHandyman === false) throw {'message':'Account with this email was already deleted. Please use a different email to sign up.', 'status':400};

    if (isHandymanExists) throw {'message':'Handyman already exists with this email Id.', 'status':409};

    if (profilePicture){
      // Validate file format (only JPG, PNG, JPEG allowed)
      const validFileFormats = ['jpg', 'jpeg', 'png'];
      const isValidFileFormat = validFileFormats.includes(profilePicture.mimetype.split('/')[1]);

      if (!isValidFileFormat) throw {'message':'Upload Image files only', 'status':400};
    }
    return true;
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error validating profile details: ', error);
    throw error;
  }
};

module.exports = {storeHandymanProfileDetails, validateHandymanProfileDetails};
