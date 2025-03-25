const Stripe = require('stripe');

const dbmodel = require('../../models/db-connection');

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
    const creditCardDetails = await db.creditCardDetails.findOne({
      'where':{'handyman_id':handymanId},
      'attributes':['card_id', 'customer_id']
    });

    // Throw error if credit card details not found
    if (!creditCardDetails) return {'creditCardDetails':null};

    /**
     * Fetch credit card details from Stripe
     * RetrieveSource method returns the credit card details
     * By using customer id and card id
     */
    const stripeCustomer = await stripe.customers.retrieveSource(creditCardDetails.customer_id, creditCardDetails.card_id);

    // Return the credit card details
    return {'creditCardDetails':stripeCustomer ? stripeCustomer : null};
  } catch (error) {
    // eslint-disable-next-line no-console
    console.log('Error getting credit card details: ', error);
    throw error;
  }
};

module.exports = {getCreditCardDetails};

    