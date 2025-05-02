const Stripe = require('stripe');

/**
 * Creates and confirms a Stripe PaymentIntent to charge a customer.
 * 
 * @param {string} customerId - The Stripe customer ID whose saved payment method will be charged.
 * @param {number} leadCharge - The lead charge to be debited from the handyman.
 * @returns {Object} - An object containig the PaymentIntent details if successful.
 * 
 * Notes:
 * - Stripe expects the amount to be provided in the smallest currency unit (e.g., cents for USD).
 * - The minimum allowed amount by Stripe is $0.50 (i.e., 50 cents).
 * - If a default payment method is not set for the customer, the operation will fail unless you manually specify a `payment_method`.
 */
const createPaymentIntents = async (customerId, leadCharge) => {
  try {
    const stripe = Stripe(process.env.STRIPE_SECRET_KEY);
    
    /**
     * Create and confirm the PaymentIntent:
     * - amount: in cents, Eg : 1000 cents which is $10.00 USD.
     * - currency: 'usd' (US Dollars).
     * - customer: Customer ID whose saved card will be charged.
     * - off_session: true. The payment is processed "off-session", because the handyman is not actively interacting during the charge.
     * - confirm: true, so Stripe immediately attempts to charge the card upon creation.
     */
    const paymentIntent = await stripe.paymentIntents.create({
      'amount':leadCharge * 100, 
      'currency':'usd',
      'customer':customerId,
      'off_session':true,
      'confirm':true
    });

    if (paymentIntent?.status !== 'succeeded') throw {
      'status':402,
      'message':`Payment failed with status: ${paymentIntent.status}. Please check your payment method or try again.`
    };
    
    console.log(paymentIntent);
    
    return paymentIntent;

  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error creating payment Intent:', error);
    throw error;
  }
};

module.exports = {createPaymentIntents};