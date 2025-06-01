const stripeService = require('../../services/stripe/onboard-handyman-to-stripe');

/**
 * Onboard Handyman to Stripe Connected Account API
 * 
 * @param {Request} req - HTTP Request containing authenticated handyman info
 * @param {Response} res - HTTP Response
 * @returns {Response<JSON>} Returns Stripe onboarding link and account ID
 */
const onboardHandymanToStripeAPI = async (req, res) => {
  try {

    // To onboard handyman to stripe connect by passing the handymanId and businessType
    const response = await stripeService.onboardHandymanToStripe(req?.handyman?.handyman_id, req?.handyman?.email_id, req?.handyman?.type);

    return res.status(200).json({...response});
  } catch (err) {
    return res.status(err?.status || 500).json({'error':err.message || err});
  }
};

module.exports = {onboardHandymanToStripeAPI};
