const stripe = require('../../services/stripe/create-customer');

/**
 * API to create a SetupIntent and create an Stripe customer (handyman).
 *
 * @param {Request} req - HTTP request object (expects handyman_id in body/query/token).
 * @param {Response} res - HTTP response object.
 * @returns {Response<JSON>} - Returns a JSON response containing the SetupIntent or an error message.
 */
const createCustomerAndSetupIntentAPI  = async (req, res) => {
  try {
    //  Call the function to create a customer and setup intent
    const setupIntents = await stripe.createCustomerAndSetupIntent(req.handyman);

    res.json({setupIntents});
  } catch (error) {
    res.status(error?.status || 500).json({'error':error.message || error});
  }
};

module.exports = {createCustomerAndSetupIntentAPI};