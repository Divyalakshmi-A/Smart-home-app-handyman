/**
 * Fetches credit card details for a given handyman from the database.
 *
 * @param {Object} db - Initialized Sequelize DB instance containing models.
 * @param {number} handymanId - Unique ID of the handyman.
 * @returns {Promise<Object|null>} Promise resolving to the credit card details object if found, or null otherwise.
 */
const getCreditCardDetailsByHandymanId = async (db, handymanId) => {

  // Get the credit card details by handyman_id
  const creditCardDetails = await db.creditCardDetails.findOne({
    'where':{'handyman_id':handymanId}
  });

  return creditCardDetails;
};

module.exports = {getCreditCardDetailsByHandymanId};
