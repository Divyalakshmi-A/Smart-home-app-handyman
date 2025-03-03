// /**
//  * Updates the handyman's personal information and address in the database.
//  * @param {Object} db - The database connection object.
//  * @param {number} handyman_id - The unique ID of the handyman.
//  * @param {Object} updatePersonalDetails - The details to be updated, such as name, email, and address.
//  * @param {string|null} profilePicturePath - The updated profile picture path or null if unchanged.
//  * @param {Object} transaction - The Sequelize transaction object for atomic updates.
//  * @throws {Error} Throws an error if the database update fails.
//  * @returns {Promise<void>} Resolves when the update is successful.
//  */
// const updateHandymanInfo = async (db, handyman_id, updatePersonalDetails, profilePicturePath, transaction) => {
//   try {
//     // Update handyman_info
//     await db.handymanInfo.update(
//       {...updatePersonalDetails, 'profile_picture_path':profilePicturePath},
//       {'where':{handyman_id}, transaction}
//     );

//     // Update handyman_address
//     await db.handymanAddress.update(
//       {
//         'address_line1':updatePersonalDetails.address_line1,
//         'address_line2':updatePersonalDetails.address_line2,
//         'state':updatePersonalDetails.state,
//         'city':updatePersonalDetails.city,
//         'postal_code':updatePersonalDetails.postal_code,
//         'country':updatePersonalDetails.country,
//         'landmark':updatePersonalDetails.landmark
//       },
//       {'where':{handyman_id}, transaction}
//     );
//   } catch (error) {
//     // eslint-disable-next-line no-console
//     console.error('Error while update personal info', error);
//     throw error;
//   }
// };

// module.exports = {updateHandymanInfo};
const updateHandymanInfo = async (db, handyman_id, updatePersonalDetails, profilePicturePath, transaction) => {
  try {
    // Determine whether to update individual or business details
    const updateFields = {};
    
    if (updatePersonalDetails.type === 'Individual') {
      updateFields.first_name = updatePersonalDetails.first_name;
      updateFields.last_name = updatePersonalDetails.last_name;
    } else if (updatePersonalDetails.type === 'Business') {
      updateFields.business_name = updatePersonalDetails.business_name;
      updateFields.business_type = updatePersonalDetails.business_type;
    }

    if (profilePicturePath) {
      updateFields.profile_picture_path = profilePicturePath;
    }

    // Update handyman_info table
    await db.handymanInfo.update(updateFields, {
      'where':{handyman_id},
      transaction
    });

    // Update handyman_address table
    await db.handymanAddress.update(
      {
        'address_line1':updatePersonalDetails.address_line1,
        'address_line2':updatePersonalDetails.address_line2,
        'state':updatePersonalDetails.state,
        'city':updatePersonalDetails.city,
        'postal_code':updatePersonalDetails.postal_code,
        'country':updatePersonalDetails.country,
        'landmark':updatePersonalDetails.landmark
      },
      {'where':{handyman_id}, transaction}
    );

  } catch (error) {
    console.error('Error while updating personal info:', error);
    throw error;
  }
};

module.exports = {updateHandymanInfo};