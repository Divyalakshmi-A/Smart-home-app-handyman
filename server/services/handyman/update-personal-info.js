const model = require('../../models/db-connection');

/**
 * Update handyman personal information.
 * @param {string} handyman_id - The ID of the handyman.
 * @param {object} updatePersonalDetails - Handyman details to be updated.
 * @param {object} file - Optional profile picture file.
 * @returns {Promise<object>} - Updated handyman details.
 */
const updatePersonalInfo = async (handyman_id, updatePersonalDetails, file) => {
  try {
    // Initialize the database models
    const db = model.initializeModels();

    // Fetch existing handyman details
    const existingHandymanProfilePicture = await db.handymanInfo.findAll({
      'attribute':['profile_picture_path'],
      'where':{
        'handyman_id':handyman_id
      }
    });

    if (!existingHandymanProfilePicture) throw {'status':404, 'message':'Handyman not found'};
   

    // Update handyman details in database
    const updatePersonalInfo = await db.handymanInfo.update({
      first_name,
      last_name,
      contact_number,
      alternate_contact_number,
      address_line1,
      address_line2,
      state,
      city,
      postal_code,
      country,
      landmark,
      profile_picture_path
    },
    {
      'where':{handyman_id}
    });
    
    if (updatePersonalInfo) return {'message':'Handyman info updated successfully'};
    else throw {'message':'Failed to update the handyman info', 'status':400}; 
  } catch (error) {
    throw error;
  }
};

module.exports = {updatePersonalInfo};