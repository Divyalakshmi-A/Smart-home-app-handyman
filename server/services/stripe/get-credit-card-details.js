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
      'attributes':['customer_id', 'is_available']
    });

    // Return null if credit card details or is_available is false not found
    if (!creditCardDetails || creditCardDetails.is_available === false) return {'creditCardDetails':null};

    /**
     * Fetch credit card details from Stripe
     * ListSources method returns the credit card details
     * By using customer id
     */
    const customerId = String(creditCardDetails.customer_id);
    const cards = await stripe.customers.listSources(customerId, {'object':'card', 'limit':1});

    // Return the credit card details
    return {'creditCardDetails':cards.data.length > 0 ? cards.data : null};
  } catch (error) {
    // eslint-disable-next-line no-console
    console.log('Error getting credit card details: ', error);
    throw error;
  }
};

module.exports = {getCreditCardDetails};

    