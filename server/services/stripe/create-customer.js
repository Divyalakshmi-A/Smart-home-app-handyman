const Stripe = require('stripe');

const model = require('../../models/db-connection');
const SetupIntents = require('./create-setup-intents');
const utils = require('../../utils/stripe/create-customer');

/**
 * Creates a Stripe customer for the handyman if not exists, stores the customer in DB,
 * and then creates a SetupIntent for a customer.
 * 
 * @param {object} handymanDetails - Details of handyman
 * @returns {Promise<Object>} - SetupIntent object
 * @throws {Error} - If Stripe or DB operations fail
 */
const createCustomerAndSetupIntent = async (handymanDetails) => {  
  try {
    // Initialize Stripe with the secret key
    const stripe = Stripe(process.env.STRIPE_SECRET_KEY);

    // Initializing the database models
    const db = await model.initializeModels();

    // Retrieve the existing card/customer details from the database
    const existingCard = await db.creditCardDetails.findOne({'where':{'handyman_id':handymanDetails?.handyman_id}});

    /**
     * Check if a credit card is already available.
     * If so, no need to create a setup intent — throw an error.
     */
    if (existingCard && existingCard?.customer_id && existingCard?.is_available) throw {'status':400, 'message':'Credit card is already added for your account.'};

    // Customer already exists, return to create and return the SetupIntent directly
    if (existingCard && existingCard?.customer_id) return await SetupIntents.createSetupIntents(stripe, existingCard.customer_id);

    // Set the customer's name using first and last name for individuals, or business name for businesses
    const fullName = handymanDetails?.type === 'Individual'
      ? `${handymanDetails?.first_name} ${handymanDetails?.last_name}`
      : handymanDetails?.business_name;

    // Create customer in Stripe
    const customer = await stripe.customers.create({
      'name':fullName,
      'email':handymanDetails?.email_id
    });

    // Save customer ID in CreditCardDetails table
    await utils.storeCustomerId(stripe, customer.id, handymanDetails?.handyman_id, existingCard, db);

    // Create and return the SetupIntent for the new customer
    return await SetupIntents.createSetupIntents(stripe, customer.id);
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Failed in createCustomerAndSetupIntent service:', error);
    throw error;
  }
};

module.exports = {createCustomerAndSetupIntent};