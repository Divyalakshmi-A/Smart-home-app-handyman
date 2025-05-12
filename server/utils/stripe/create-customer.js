const stripe = require('stripe');

/**
 * Store the Stripe customer ID for a handyman in the database.
 * If storage fails, delete the Stripe customer to prevent orphaned data.
 *
 * @param {string} customer_id - The Stripe customer ID to be stored.
 * @param {string} handyman_id - The handyman ID associated with the customer.
 * @param {Object} db - Database instance for storing credit card details.
 * @returns {Promise<Object>} - The created creditCardDetails .
 * @throws {Error} - Throws an error if database storage fails.
 */
const storeCreditCardInDb = async (customer_id, handyman_id, db) => {
  // Initialize Stripe with the secret key
  const Stripe = stripe(process.env.STRIPE_SECRET_KEY);
  try {
    const storeCreditCard = await db.creditCardDetails.create({
      'handyman_id':handyman_id,
      'customer_id':customer_id,
      'is_available':false
    });
    
    return storeCreditCard;
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error storing credit card details in db', error);

    // If database storage fails, remove the customer from Stripe
    await Stripe.customers.del(customer_id)
      // eslint-disable-next-line no-console
      .then(() => console.log(`${customer_id} has been removed from Stripe`))
      // eslint-disable-next-line no-console
      .catch(() => console.log('Failed to remove Stripe customer'));
    throw error;
  }
};

module.exports = {storeCreditCardInDb};
