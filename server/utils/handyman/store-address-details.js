const validate = require('../../utils/handyman/validate-cities-in-state-list');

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
    // Validate city and state
    const checkCityandState = [{
      'city':handymanInfo?.city,
      'state':handymanInfo?.state
    }];

    await validate.validateCitiesInStateList(checkCityandState);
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

module.exports = {storeAddress};
