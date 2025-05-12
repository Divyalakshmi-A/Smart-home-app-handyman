const Stripe = require('../../services/stripe/create-customer');

/**
 * API to create a SetupIntent and create an Stripe customer (handyman).
 *
 * @param {Request} req - HTTP request object (expects handyman_id in body/query/token).
 * @param {Response} res -  HTTP response object.
 * @returns {Promise<Response>} - Returns a JSON response containing the SetupIntent or an error message.
 */
const createCustomerAndSetupIntentAPI  = async (req, res) => {
  try {
    const handyman_id = req.handyman?.handyman_id;

    //  Creates a SetupIntent for a given handyman by invoking the Stripe API.
    const setupIntent = await Stripe.createCustomerAndSetupIntent(handyman_id);

    res.json({setupIntent});
  } catch (error) {
    res.status(500).json({'error':error});
  }
};

module.exports = {createCustomerAndSetupIntentAPI};