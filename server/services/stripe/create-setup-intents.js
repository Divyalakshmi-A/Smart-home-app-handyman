const Stripe = require('stripe');

/**
 * Creates a SetupIntents to save a payment method for future use.
 * 
 * @param {string} customer_id - The ID of the customer for whom the SetupIntents is created.
 * @returns {Promise<Object>} A SetupIntents object containing client_secret and other details.
 * @throws {Error} Throws an error if the SetupIntents creation fails.
 */
const createSetupIntents = async (customer_id) => {
  try {
    const stripe = Stripe(process.env.STRIPE_SECRET_KEY);
    
    /**
     * Create a SetupIntents with a customer
     * 
     * The response from this API call includes a `client_secret`, which is required for frontend integration
     * using Stripe.js. This `client_secret` is used to securely collect and confirm payment details on the client side.
     */
    const setupIntents = await stripe.setupIntents.create({
      'payment_method_types':['card'],
      'customer':customer_id
    });

    return setupIntents;

  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error creating Setup Intent:', error);
    throw error;
  }

};

module.exports = {createSetupIntents};