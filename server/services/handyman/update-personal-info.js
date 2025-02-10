const model = require('../../models/db-connection');
const handyman =  require('../../utils/handyman/update-address');
const space = require('../../services/space/space-put-object');
const remove = require('../../services/space/space-delete-object');

const updatePersonalInfo = async (handyman_id, updatePersonalDetails, file) => {
  try {
    // Initialize database models
    const db = await model.initializeModels();

    // Fetch existing handyman
    const existingHandyman = await db.handymanInfo.findOne({
      'attributes':['profile_picture_path'],
      'where':{handyman_id}
    });

    if (!existingHandyman) throw {'status':404, 'message':'Handyman not found'};

    let profilePicturePath = existingHandyman.profile_picture_path;

    // Handle profile picture update
    if (file && file.mimetype) {
      const allowedFormats = ['jpg', 'jpeg', 'png'];
      const fileExtension = file.mimetype.split('/')[1].toLowerCase();

      if (!allowedFormats.includes(fileExtension)) throw {'status':400, 'message':'Only JPG, JPEG, and PNG files are allowed.'};

      // Delete old profile picture if exists
      if (profilePicturePath) await remove.deleteObjectFromSpace(profilePicturePath);
      
      // Rename file for uniqueness
      file.originalname = `${handyman_id}-${file.originalname}`;

      // Upload new file
      profilePicturePath = await space.putObjectInSpace(file, 'handyman/profile-pictures');
    }

    // Start transaction
    const transaction = await db.sequelize.transaction();

    try {
      // Update handyman_info
      await db.handymanInfo.update(
        {...updatePersonalDetails, 'profile_picture_path':profilePicturePath},
        {'where':{handyman_id}, transaction}
      );

      // Call function to update or insert address
      await handyman.updateAddress(db, handyman_id, updatePersonalDetails, transaction);

      // Commit transaction
      await transaction.commit();

      return {'message':'Handyman info updated successfully.'};
    } catch (error) {
      await transaction.rollback();
      throw {'status':500, 'message':'Database update failed'};
    }
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error while update personal info', error);
    throw error;
  }
};

module.exports = {updatePersonalInfo};