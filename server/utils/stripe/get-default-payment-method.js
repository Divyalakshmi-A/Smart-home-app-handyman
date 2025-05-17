/**
 * Validates if a Stripe customer has a default payment method.
 * If present then return the payment method else throw error
 *
 * @param {string} customerId - The Stripe customer ID to validate.
 * @param {import('stripe').Stripe} stripe - An instance of the Stripe SDK.
 * @returns {string} - The default payment method ID.
 * @throws {Error} - If the customer does not have a default payment method or in case of any failure.
 */
const getDefaultPaymentMethod = async (customerId, stripe) => {
  try {

    const customer = await stripe.customers.retrieve(customerId);

    const paymentMethod = customer?.invoice_settings?.default_payment_method;

    if (!customer || !paymentMethod) {
      throw {
        'status':400,
        'message':'You don\'t have a default payment method set. Please add or re-add your credit card to proceed.'
      };
    }

    return paymentMethod;
  } catch (error) {
    throw error;
  }
};

module.exports = {getDefaultPaymentMethod};