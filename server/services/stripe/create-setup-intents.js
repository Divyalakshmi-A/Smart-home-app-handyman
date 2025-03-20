const Stripe = require('stripe');

/**
 * Creates a SetupIntent to save a payment method for future use.
 * 
 * @async
 * @function createSetupIntents
 * @returns {Promise<Object>} A SetupIntent object containing client_secret and other details.
 * @throws {Error} Throws an error if the SetupIntent creation fails.
 */
const createSetupIntents = async () => {
  try {
    const stripe = Stripe(process.env.STRIPE_SECRET_KEY);
    
    /**
     * Create a SetupIntent without a customer
     * 
     * The response from this API call includes a `client_secret`, which is required for frontend integration
     * using Stripe.js. This `client_secret` is used to securely collect and confirm payment details on the client side.
     */
    const setupIntents = await stripe.setupIntents.create({
      'payment_method_types':['card']
    });

    return setupIntents;

  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error creating Setup Intent:', error);
    throw error;
  }

};

module.exports = {createSetupIntents};