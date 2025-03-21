const stripe = require('../../services/stripe/create-setup-intents');

/**
 * API to create a SetupIntent for saving a payment method.
 * 
 * @param {Request} req - HTTP request object.
 * @param {Response} res - HTTP response object.
 * @returns {Response<JSON>} Returns a JSON response containing the SetupIntent or an error message.
 */
const createSetupIntentsAPI = async (req, res) => {
  try {

    // Create a SetupIntent for saving a payment method (card details)
    const setupIntents = await stripe.createSetupIntents();

    res.json({setupIntents});
  } catch (error) {
    res.status(500).json({'error':error});
  }
};

module.exports = {createSetupIntentsAPI};