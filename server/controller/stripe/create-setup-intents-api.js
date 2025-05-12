const Stripe = require('../../services/stripe/create-customer');

/**
 * API to create a SetupIntent tied to a Stripe customer (handyman).
 *
 * @param {Request} req - Express request object (expects handyman_id in body/query/token).
 * @param {Response} res - Express response object.
 * @returns {Promise<Response>} - JSON containing SetupIntent or error message.
 */
const createCustomerAndSetupIntentAPI = async (req, res) => {
  try {
    const handyman_id = req.handyman?.handyman_id;

    // Call service to handle logic
    const setupIntent = await Stripe.createCustomerAndSetupIntent(handyman_id);

    res.status(200).json({setupIntent});
  } catch (error) {
    res.status(500).json({'error':'Failed to create SetupIntent'});
  }
};

module.exports = {createCustomerAndSetupIntentAPI};
