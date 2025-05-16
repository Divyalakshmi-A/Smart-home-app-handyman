const Stripe = require('stripe');

const stripe = Stripe(process.env.STRIPE_SECRET_KEY);
const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET;

const stripeService = require('../../services/stripe/update-onboarding-status');

/**
 * Stripe Webhook Handler to Update Onboarding Status
 * 
 * @param {Request} req - Raw HTTP request from Stripe Webhook
 * @param {Response} res - HTTP Response
 * @returns {Response<JSON>} Acknowledgement response to Stripe
 */
const updateOnboardingStatusWebhookAPI = async (req, res) => {
  try {
    // Retrieve Stripe's signature header for verification
    const signature = req.headers['stripe-signature'];

    let event;
    
    /**
     * Verify webhook signature and extract the event.
     * Stripe requires you to verify the event signature using the webhook secret
     * to prevent spoofing or man-in-the-middle attacks.
     * See https://stripe.com/docs/webhooks#verify-events for more information.
     */ 
    try {
      event = stripe.webhooks.constructEvent(req.body, signature, endpointSecret);
    } catch (err) {
      // eslint-disable-next-line no-console
      console.error('Webhook Error:', err.message);

      // Invalid signature or payload - notify Stripe with 400 response
      return res.status(400).send(`Webhook Error: ${err.message}`);
    }

    // Delegate to service to process the event and update onboarding status
    const response = await stripeService.updateOnboardingStatusWebhook(event);
    
    return res.status(200).json({...response});
  } catch (error) {
    return res.status(500).json({'error':error?.message || error});
  }
};

module.exports = {updateOnboardingStatusWebhookAPI};
