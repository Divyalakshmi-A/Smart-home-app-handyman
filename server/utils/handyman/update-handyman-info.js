const zipcodes = require('zipcodes');

/**
 * Validates whether the given postal code, state, and city belong to each other in the USA.
 * @param {Object} db - The database instance to query location data.
 * @param {Object} updatePersonalDetails - The object containing personal details.
 * @returns {Promise<boolean>} - Returns true if validation is successful, otherwise throws an error.
 * @throws {Object} - Throws an error if validation fails, with status and message.
 */
const validateZipcode = async (updatePersonalDetails) => {
  try {
    // Map of full state names to their abbreviations
    const stateAbbreviations = {
      'Alabama':'AL', 'Alaska':'AK', 'Arizona':'AZ', 'Arkansas':'AR', 'California':'CA',
      'Colorado':'CO', 'Connecticut':'CT', 'Delaware':'DE', 'Florida':'FL', 'Georgia':'GA',
      'Hawaii':'HI', 'Idaho':'ID', 'Illinois':'IL', 'Indiana':'IN', 'Iowa':'IA', 'Kansas':'KS',
      'Kentucky':'KY', 'Louisiana':'LA', 'Maine':'ME', 'Maryland':'MD', 'Massachusetts':'MA',
      'Michigan':'MI', 'Minnesota':'MN', 'Mississippi':'MS', 'Missouri':'MO', 'Montana':'MT',
      'Nebraska':'NE', 'Nevada':'NV', 'New Hampshire':'NH', 'New Jersey':'NJ', 'New Mexico':'NM',
      'New York':'NY', 'North Carolina':'NC', 'North Dakota':'ND', 'Ohio':'OH', 'Oklahoma':'OK',
      'Oregon':'OR', 'Pennsylvania':'PA', 'Rhode Island':'RI', 'South Carolina':'SC', 
      'South Dakota':'SD', 'Tennessee':'TN', 'Texas':'TX', 'Utah':'UT', 'Vermont':'VT',
      'Virginia':'VA', 'Washington':'WA', 'West Virginia':'WV', 'Wisconsin':'WI', 'Wyoming':'WY'
    };

    const {postal_code, state, city} = updatePersonalDetails;

    // Lookup ZIP code
    const locationData = zipcodes.lookup(parseInt(postal_code));

    if (!locationData) throw {'status':400, 'message':'Invalid postal code.'};
    
    // Convert state name to abbreviation (if given as full name)
    const expectedState = stateAbbreviations[state] || state;

    // Validate state
    if (locationData.state !== expectedState) throw {'status':400, 'message':`Postal code ${postal_code} does not match state ${state}.`};
    
    // Validate city (ZIP code lookup returns one city, but ZIPs can cover multiple cities)
    if (!locationData.city.toLowerCase().includes(city.toLowerCase())) throw {'status':400, 'message':`City ${city} does not belong to postal code ${postal_code}.`};
    
    return true;
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Location validation failed:', error);
    throw error;
  }
};

/**
 * Updates the handyman's personal information and address in the database.
 * @param {Object} db - The database connection object.
 * @param {number} handyman_id - The unique ID of the handyman.
 * @param {Object} updatePersonalDetails - The details to be updated, such as name, email, and address.
 * @param {string|null} profilePicturePath - The updated profile picture path or null if unchanged.
 * @param {Object} transaction - The Sequelize transaction object for atomic updates.
 * @throws {Error} Throws an error if the database update fails.
 * @returns {Promise<void>} Resolves when the update is successful.
 */
const updateHandymanInfo = async (db, handyman_id, updatePersonalDetails, profilePicturePath, transaction, existingHandymanInfo) => {
  try {
    // Validate required fields based on type
    if (updatePersonalDetails.type === 'Individual') {
      if (!updatePersonalDetails.first_name || !updatePersonalDetails.last_name) throw {'status':400, 'message':'First name and last name are required for Individual type.'};
    } else if (updatePersonalDetails.type === 'Business') {
      if (!updatePersonalDetails.business_name || !updatePersonalDetails.business_type) throw {'status':400, 'message':'Business name and business type are required for Business type.'};
    } else throw {'status':400, 'message':'Invalid type. Type must be either Individual or Business.'};
    
    // Fetch existing handyman details
    // const existingHandymanInfo = await db.handymanInfo.findOne({'where':{handyman_id}});
    const existingHandymanAddress = await db.handymanAddress.findOne({'where':{handyman_id}});

    if (!existingHandymanInfo || !existingHandymanAddress) throw {'status':404, 'message':'Handyman not found.'};

    // Prepare current values for comparison
    const currentValues = {
      'type':existingHandymanInfo.type,
      'first_name':existingHandymanInfo.first_name,
      'last_name':existingHandymanInfo.last_name,
      'business_name':existingHandymanInfo.business_name,
      'business_type':existingHandymanInfo.business_type,
      'contact_number':existingHandymanInfo.contact_number,
      'alternate_contact_number':existingHandymanInfo.alternate_contact_number,
      'about_me':existingHandymanInfo.about_me,
      'referral_code':existingHandymanInfo.referral_code,
      'year_of_experience':existingHandymanInfo.year_of_experience,
      'profile_picture_path':existingHandymanInfo.profile_picture_path,
      'address_line1':existingHandymanAddress.address_line1,
      'address_line2':existingHandymanAddress.address_line2,
      'state':existingHandymanAddress.state,
      'city':existingHandymanAddress.city,
      'postal_code':existingHandymanAddress.postal_code,
      'country':existingHandymanAddress.country,
      'land_mark':existingHandymanAddress.land_mark
    };

    // Prepare incoming values for comparison
    const incomingValues = {
      'type':updatePersonalDetails.type,
      'first_name':updatePersonalDetails.type === 'Individual' ? updatePersonalDetails.first_name : null,
      'last_name':updatePersonalDetails.type === 'Individual' ? updatePersonalDetails.last_name : null,
      'business_name':updatePersonalDetails.type === 'Business' ? updatePersonalDetails.business_name : null,
      'business_type':updatePersonalDetails.type === 'Business' ? updatePersonalDetails.business_type : null,
      'contact_number':updatePersonalDetails.contact_number,
      'alternate_contact_number':updatePersonalDetails.alternate_contact_number || null,
      'about_me':updatePersonalDetails.about_me,
      'referral_code':updatePersonalDetails.referral_code || null,
      'year_of_experience':updatePersonalDetails.year_of_experience,
      'profile_picture_path':profilePicturePath,
      'address_line1':updatePersonalDetails.address_line1,
      'address_line2':updatePersonalDetails.address_line2 || null,
      'state':updatePersonalDetails.state,
      'city':updatePersonalDetails.city,
      'postal_code':updatePersonalDetails.postal_code,
      'country':updatePersonalDetails.country,
      'land_mark':updatePersonalDetails.land_mark || null
    };

    /**
     * Check if all current values match the incoming values.
     * This ensures that no update is performed if there are no actual changes
     */
    const isAllValuesMatch = Object.entries(currentValues).every(
      ([key, value]) => String(value) === String(incomingValues[key]));

    if (isAllValuesMatch) throw {'status':400, 'message':'No changes to update.'};

    // Validate that contact numbers are different
    if (updatePersonalDetails.contact_number === updatePersonalDetails.alternate_contact_number) throw {'status':400, 'message':'Contact number and alternate contact number cannot be the same. Please provide an alternate number.'};
    
    // Initialize empty object to update individual or business details
    const updateFields = {};

    if (updatePersonalDetails.type === 'Individual') {
      updateFields.first_name = updatePersonalDetails.first_name;
      updateFields.last_name = updatePersonalDetails.last_name;
    } else if (updatePersonalDetails.type === 'Business') {
      updateFields.business_name = updatePersonalDetails.business_name;
      updateFields.business_type = updatePersonalDetails.business_type;
    }

    // Update handyman_info
    await db.handymanInfo.update(
      {
        ...updateFields,
        'profile_picture_path':profilePicturePath,
        'contact_number':updatePersonalDetails.contact_number,
        'alternate_contact_number':updatePersonalDetails.alternate_contact_number || null,
        'about_me':updatePersonalDetails.about_me,
        'referral_code':updatePersonalDetails.referral_code || null,
        'year_of_experience':updatePersonalDetails.year_of_experience
      },
      {'where':{handyman_id}, transaction}
    );

    // Update handyman_address
    await db.handymanAddress.update(
      {
        'address_line1':updatePersonalDetails.address_line1,
        'address_line2':updatePersonalDetails.address_line2 || null,
        'state':updatePersonalDetails.state,
        'city':updatePersonalDetails.city,
        'postal_code':updatePersonalDetails.postal_code,
        'country':updatePersonalDetails.country,
        'land_mark':updatePersonalDetails.land_mark || null
      },
      {'where':{handyman_id}, transaction}
    );

  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error while updating personal info:', error);
    throw error;
  }
};


module.exports = {updateHandymanInfo, validateZipcode};