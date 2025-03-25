const validate = require('./validate-cities-in-state-list');
const zipCode = require('./update-handyman-info');

/**
 * Stores the address of a handyman in the database.
 *
 * @param {Object} handymanInfo - Handyman's details including address.
 * @param {string|number} handymanId - Unique ID of the handyman.
 * @param {Object} db - Database instance containing models.
 * @param {Object} transaction - Database transaction object.
 * @returns {Promise<Object>} - Returns the created address record.
 * @throws {Error} - Throws an error if address storage fails.
 */
const storeAddress = async (handymanInfo, handymanId, db, transaction) => {
  try {
    // Insert handyman address into the database
    const response = await db.handymanAddress.create({
      'handyman_id':handymanId,
      'address_line1':handymanInfo?.addressLine1,
      'address_line2':handymanInfo?.addressLine2 || null,
      'city':handymanInfo?.city,
      'country':handymanInfo?.country,
      'state':handymanInfo?.state,
      'postal_code':handymanInfo?.postalCode
    }, {transaction});

    return response;
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error storing address: ', error);
    throw error;
  }
};

/**
 * Validates the city and state information for a handyman.
 *
 * @async
 * @param {Object} handymanInfo - The handyman's information.
 * @param {string} handymanInfo.city - The city where the handyman operates.
 * @param {string} handymanInfo.state - The state where the handyman operates.
 * @returns {Boolean} Returns true if the city and state are valid.
 * @throws {Error} Throws an error if the city and state validation fails.
 */
const validateAddress = async(handymanInfo) => {
  try {
    // Validate city and state
    const checkCityandState = [{
      'city':handymanInfo?.city,
      'state':handymanInfo?.state
    }];

    // Validate postal code for given state and city
    await zipCode.validateZipcode({
      'postal_code':handymanInfo?.postalCode,
      'city':handymanInfo?.city,
      'state':handymanInfo?.state
    });

    // Check if the city belongs to the state
    const response = await validate.validateCitiesInStateList(checkCityandState);
    return response;
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error validating address: ', error);
    throw error;
  }
};

module.exports = {storeAddress, validateAddress};
