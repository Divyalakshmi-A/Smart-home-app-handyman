const dbmodel = require('../../models/db-connection');
const Stripe = require('stripe');
const stripe = Stripe(process.env.STRIPE_SECRET_KEY);
const SetupIntents = require('./create-setup-intents');

/**
 * Creates a Stripe customer for the handyman if not exists, stores the customer in DB,
 * and then creates a SetupIntent for saving card info.
 *
 * @param {Object} db - Sequelize models
 * @param {Object} handymanInfo - Handyman data including handyman_id, email_id, first_name, last_name, business_name and type.
 * @returns {Promise<Object>} - SetupIntent object
 * @throws {Error} - If Stripe or DB operations fail
 */
const createCustomerAndSetupIntent = async (handyman_id) => {  
  // Initializing the database models
  const db = await dbmodel.initializeModels();
  
  try {
    // Fetch handyman's email_id, first_name, last_name, type and business_name from handymanInfo for storing an name in Stripe customer
    const handymanInfo = await db.handymanInfo.findOne({
      'where':{'handyman_id':handyman_id},
      'attributes':['handyman_id', 'email_id', 'first_name', 'last_name', 'business_name', 'type']
    });

    // Check if customer already exists in DB
    const existingCard = await db.creditCardDetails.findOne({'where':{handyman_id}});

    if (existingCard) {
      // Customer already exists, return SetupIntent directly
      return await SetupIntents.createSetupIntents(existingCard.customer_id);
    }

    // Set the customer's name using first and last name for individuals, or business name for businesses
    const fullName = handymanInfo.type === 'individual'
      ? `${handymanInfo.first_name} ${handymanInfo.last_name}`
      : handymanInfo.business_name;

    // Create customer in Stripe
    const customer = await stripe.customers.create({
      'name':fullName,
      'email':handymanInfo.email_id
    });

    // Save the customer_id, is_available as default 'false' and handyman_id in the database
    await db.creditCardDetails.create({
      'handyman_id':handyman_id,
      'customer_id':customer.id,
      'is_available':false
    });
    
    // Create SetupIntent for the new customer
    return await SetupIntents.createSetupIntents(customer.id);
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Failed in createCustomerAndSetupIntent service:', error);
    throw error;
  }
};

module.exports = {createCustomerAndSetupIntent};