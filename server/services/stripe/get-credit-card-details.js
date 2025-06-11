const Stripe = require('stripe');

const dbmodel = require('../../models/db-connection');
const utils = require('../../utils/handyman/get-credit-card-details-by-handyman-id');

/**
 * Get the credit card details of a specific handyman
 * @param {number} handymanId - The unique ID of the handyman
 * @returns {Object} An object containing the credit card details of the specified handyman
 * @throws {Error} Throws an error if credit card details not found
 */
const getCreditCardDetails = async (handymanId) => {
  try {
    const stripe = Stripe(process.env.STRIPE_SECRET_KEY);
    
    // Initialize database models
    const db = await dbmodel.initializeModels();

    // Fetch credit card details from the database
    const creditCardDetails = await utils.getCreditCardDetailsByHandymanId(db, handymanId);

    // Return null if credit card details or is_available is false not found
    if (!creditCardDetails || creditCardDetails.is_available === false) return {'creditCardDetails':null};

    /**
     * Fetch credit card details from Stripe
     * Stripe's customer retrieve method retrieves the customer details along with the default payment method
     * By using customer id
     */
    const customer = await stripe.customers.retrieve(creditCardDetails.customer_id);

    const defaultPaymentMethodId = customer.invoice_settings?.default_payment_method;

    if (!defaultPaymentMethodId) return {'creditCardDetails':null};

    // Retrieve the default payment method
    const defaultPaymentMethod = await stripe.paymentMethods.retrieve(defaultPaymentMethodId);

    const cardDetails = defaultPaymentMethod.card || null;

    return {'creditCardDetails':{
      ...cardDetails,
      'card_holder_name':customer?.name || null,
      'postal_code':defaultPaymentMethod?.billing_details?.address?.postal_code || null
    }};
  } catch (error) {
    // eslint-disable-next-line no-console
    console.log('Error getting credit card details: ', error);
    throw error;
  }
};

module.exports = {getCreditCardDetails};

    