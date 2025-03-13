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
//     // Initialize empty object to update individual or business details
//     const updateFields = {};
    
//     if (updatePersonalDetails.type === 'Individual') {
//       updateFields.first_name = updatePersonalDetails.first_name;
//       updateFields.last_name = updatePersonalDetails.last_name;
//     } else if (updatePersonalDetails.type === 'Business') {
//       updateFields.business_name = updatePersonalDetails.business_name;
//       updateFields.business_type = updatePersonalDetails.business_type;
//     }

//     // check if the contact number and alternate contact are equal throws an error.
//     if (updatePersonalDetails.contact_number === updatePersonalDetails.alternate_contact_number) throw {'status':400, 'message':'Contact number and alternate contact number cannot be the same. Please provide alternate number.'};

//     // Update handyman_info
//     await db.handymanInfo.update( 
//       {
//         ...updateFields,
//         'profile_picture_path':profilePicturePath,
//         'contact_number':updatePersonalDetails.contact_number,
//         'alternate_contact_number':updatePersonalDetails.alternate_contact_number,
//         'about_me':updatePersonalDetails.about_me,
//         'referral_code':updatePersonalDetails.referral_code,
//         'year_of_experience':updatePersonalDetails.year_of_experience
//       },
//       {'where':{'handyman_id':handyman_id}, transaction}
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
//         'land_mark':updatePersonalDetails.land_mark
//       },
//       {'where':{'handyman_id':handyman_id}, transaction}
//     );

//   } catch (error) {
//     // eslint-disable-next-line no-console
//     console.error('Error while updating personal info:', error);
//     throw error;
//   }
// };

// module.exports = {updateHandymanInfo};
/**
 * Updates the handyman's personal information and address in the database.
 * @param {Object} db - The database connection object.
 * @param {number} handyman_id - The unique ID of the handyman.
 * @param {Object} updatePersonalDetails - The details to be updated, such as name, email, and address.
 * @param {string|null} profilePicturePath - The updated profile picture path or null if unchanged.
 * @param {Object} transaction - The Sequelize transaction object for atomic updates.
 * @throws {Error} Throws an error if there are no changes or if the database update fails.
 * @returns {Promise<void>} Resolves when the update is successful.
 */
const updateHandymanInfo = async (db, handyman_id, updatePersonalDetails, profilePicturePath, transaction) => {
  try {
    // Fetch existing handyman details
    const existingHandymanInfo = await db.handymanInfo.findOne({'where':{handyman_id}});
    const existingHandymanAddress = await db.handymanAddress.findOne({'where':{handyman_id}});

    if (!existingHandymanInfo || !existingHandymanAddress) {
      throw {'status':404, 'message':'Handyman not found.'};
    }

    // Prepare current values from the database
    const currentHandymanInfo = {
      'first_name':existingHandymanInfo.first_name || '',
      'last_name':existingHandymanInfo.last_name || '',
      'contact_number':existingHandymanInfo.contact_number || '',
      'alternate_contact_number':existingHandymanInfo.alternate_contact_number || '',
      'about_me':existingHandymanInfo.about_me || '',
      'referral_code':existingHandymanInfo.referral_code || '',
      'year_of_experience':existingHandymanInfo.year_of_experience || 0,
      'profile_picture_path':existingHandymanInfo.profile_picture_path || ''
      // 'business_name':existingHandymanInfo.business_name || '',
      // 'business_type':existingHandymanInfo.business_type || ''
    };

    // Prepare new values from the request
    const newHandymanInfo = {
      'first_name':updatePersonalDetails.first_name || '',
      'last_name':updatePersonalDetails.last_name || '',
      'contact_number':updatePersonalDetails.contact_number || '',
      'alternate_contact_number':updatePersonalDetails.alternate_contact_number || '',
      'about_me':updatePersonalDetails.about_me || '',
      'referral_code':updatePersonalDetails.referral_code || '',
      'year_of_experience':updatePersonalDetails.year_of_experience || 0,
      'profile_picture_path':profilePicturePath || ''
      // 'business_name':updatePersonalDetails.business_name || '',
      // 'business_type':updatePersonalDetails.business_type || ''
    };

    // Prepare current values for handyman address
    const currentHandymanAddress = {
      'address_line1':existingHandymanAddress.address_line1 || '',
      'address_line2':existingHandymanAddress.address_line2 || '',
      'state':existingHandymanAddress.state || '',
      'city':existingHandymanAddress.city || '',
      'postal_code':existingHandymanAddress.postal_code || '',
      'country':existingHandymanAddress.country || '',
      'land_mark':existingHandymanAddress.land_mark || ''
    };

    // Prepare new values for handyman address
    const newHandymanAddress = {
      'address_line1':updatePersonalDetails.address_line1 || '',
      'address_line2':updatePersonalDetails.address_line2 || '',
      'state':updatePersonalDetails.state || '',
      'city':updatePersonalDetails.city || '',
      'postal_code':updatePersonalDetails.postal_code || '',
      'country':updatePersonalDetails.country || '',
      'land_mark':updatePersonalDetails.land_mark || ''
    };

    // Check if there are changes in handyman_info
    const isHandymanInfoChanged = Object.keys(currentHandymanInfo).some(
      key => String(currentHandymanInfo[key]) !== String(newHandymanInfo[key])
    );

    // Check if there are changes in handyman_address
    const isHandymanAddressChanged = Object.keys(currentHandymanAddress).some(
      key => String(currentHandymanAddress[key]) !== String(newHandymanAddress[key])
    );

    // If no changes detected, throw error
    if (!isHandymanInfoChanged && !isHandymanAddressChanged) {
      throw {'status':400, 'message':'No changes to update.'};
    }

    // Ensure contact number and alternate number are different
    if (updatePersonalDetails.contact_number === updatePersonalDetails.alternate_contact_number) {
      throw {'status':400, 'message':'Contact number and alternate contact number cannot be the same. Please provide an alternate number.'};
    }

    // Update handyman_info only if there are changes
    if (isHandymanInfoChanged) {
      await db.handymanInfo.update(newHandymanInfo, {'where':{handyman_id}, transaction});
    }

    // Update handyman_address only if there are changes
    if (isHandymanAddressChanged) {
      await db.handymanAddress.update(newHandymanAddress, {'where':{handyman_id}, transaction});
    }

  } catch (error) {
    console.error('Error while updating personal info:', error);
    throw error;
  }
};

module.exports = {updateHandymanInfo};