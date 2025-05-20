/**
 * Store the Stripe customer ID for a handyman in the database.
 * If storage fails, delete the Stripe customer to prevent orphaned data.
 *
 * @param {object} stripe - Initialized stripe instance
 * @param {string} customer_id - The Stripe customer ID to be stored.
 * @param {number} handyman_id - The handyman ID associated with the customer.
 * @param {Object|null} existingCard - Existing card details for a handyman if available
 * @param {Object} db - Database instance for storing credit card details.
 * @returns {Promise<Boolean>} - true If customerId stored successfully.
 * @throws {Error} - Throws an error if database storage fails.
 */
const storeCustomerId = async (stripe, customer_id, handyman_id, existingCard, db) => {
  try {

    /**
     * Update the customer id and is_available status in existing credit card details if found
     * Otherwise create a new entry in creditCardDetails table
     */
    if (existingCard) 
      await existingCard.update({'customer_id':customer_id,
        'is_available':false});
    else 
      await db.creditCardDetails.create({
        'handyman_id':handyman_id,
        'customer_id':customer_id,
        'is_available':false
      });

    return true;
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error storing credit card details in db', error);

    // If database storage fails, remove the customer from Stripe
    await stripe.customers.del(customer_id)
      // eslint-disable-next-line no-console
      .then(() => console.log(`${customer_id} has been removed from Stripe`))
      // eslint-disable-next-line no-console
      .catch(() => console.log('Failed to remove Stripe customer'));
    throw error;
  }
};

module.exports = {storeCustomerId};
