const model = require('../../models/db-connection');
const utils = require('../../utils/handyman/store-credit-card-details');

/**
 * Stores handyman's credit card details.
 *
 * @param {Object} handymanDetails - Handyman details containing first_name, email_id, and handyman_id.
 * @param {string} token - Stripe token representing the credit card.
 * @returns {Promise<Object>} - Response containing a success message and status code.
 * @throws {Error} - Throws an error if database or Stripe operations fail.
 */
const storeCreditCardDetails = async (handymanDetails, token) => {
  try {
    // Initialize database models
    const db = await model.initializeModels();

    // Validate credit card details
    await utils.validateCreditCard(handymanDetails, db);

    // Store credit card details in stripe and in database
    const response = await utils.storeCreditCardDetails(handymanDetails, db, token);

    return response;
  } catch (error) {
    // eslint-disable-next-line no-console
    console.log('Error Storing Credit card details: ', error);
    throw error;
  }
};

module.exports = {storeCreditCardDetails};