const model = require('../../models/db-connection');
const handyman =  require('../../utils/handyman/update-handyman-info');
const space = require('../space/space-put-object');
const remove = require('../space/space-delete-object');

/**
 * Updates personal information for a handyman, including profile picture and address.
 * @param {number} handyman_id - The unique ID of the handyman.
 * @param {Object} updatePersonalDetails - The details to be updated, such as name, email, and address.
 * @param {Object} [file] - Optional file object containing the new profile picture.
 * @param {Array<object>} existingHandymanInfo - It contains the handyman details
 * @throws {Object} Throws an error if the handyman is not found, the file type is invalid, or the database update fails.
 * @returns {Promise<Object>} A success message indicating the handyman's information was updated.
 */

const updatePersonalAndAddressInfo = async (handyman_id, updatePersonalDetails, file) => {
  try {
    // Initialize database models
    const db = await model.initializeModels();

    // Fetch existing handyman
    const existingHandymanInfo = await db.handymanInfo.findOne({
      'attributes':['profile_picture_path', 'year_of_experience', 'referral_code', 
        'about_me', 'alternate_contact_number', 'contact_number', 'business_type', 
        'business_name', 'last_name', 'first_name', 'type'],
      'where':{handyman_id}
    });

    if (!existingHandymanInfo) throw {'status':404, 'message':'Handyman not found'};
        
    // Call the function to Validates whether the given postal code, state, and city belong to each other in the USA.
    await handyman.validateZipcode(updatePersonalDetails);

    let profilePicturePath = existingHandymanInfo?.profile_picture_path || null;
    let isFileChanged = false;

    // Handle profile picture update
    if (file) {
      const allowedFormats = ['jpg', 'jpeg', 'png'];
      const fileExtension = file.mimetype.split('/')[1].toLowerCase();

      if (!allowedFormats.includes(fileExtension)) throw {'status':400, 'message':'Only JPG, JPEG, and PNG files are allowed.'};

      // Delete old profile picture if exists
      if (profilePicturePath) await remove.deleteObjectFromSpace(profilePicturePath);
      
      // Rename file for uniqueness
      file.originalname = `${handyman_id}-${file.originalname}`;

      // Upload new file
      profilePicturePath = await space.putObjectInSpace(file, 'handyman/profile-pictures');
      isFileChanged = true;
    }

    // Start transaction
    const transaction = await db.sequelize.transaction();

    try {
      // Call the separated function to update database records
      await handyman.updateHandymanInfo(db, handyman_id, updatePersonalDetails, profilePicturePath, transaction, existingHandymanInfo, isFileChanged);

      // Commit transaction
      await transaction.commit();

      return {'message':'Handyman info updated successfully.'};
    } catch (error) {
      await transaction.rollback();
      throw error;
    }
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error while update personal info', error);
    throw error;
  }
};

module.exports = {updatePersonalAndAddressInfo};