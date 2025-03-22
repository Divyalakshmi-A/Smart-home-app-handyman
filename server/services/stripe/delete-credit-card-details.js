const Stripe = require('stripe');

const dbModel = require('../../models/db-connection');

/**
 * Deletes credit card details for a specific handyman.
 * @param {number} credit_card_id - The unique ID of the credit card.
 * @param {number} handyman_id - The unique ID of the handyman.
 * @returns {Object} returns a success message indicating the deletion was successful.
 * @throws {Object} throws an error if the deletion fails.
 */
const deleteCreditCardDetails = async(credit_card_id, handyman_id) => {
  try {
    // Initialize Stripe
    const stripe = Stripe(process.env.STRIPE_SECRET_KEY);
    
    // Initialize database models
    const db = await dbModel.initializeModels();

    // Fetch credit card details from the database
    const creditCardDetails = await db.creditCardDetails.findOne({
      'where':{'handyman_id':handyman_id, 'credit_card_id':credit_card_id},
      'attributes':['card_id', 'customer_id']
    });
    
    // Throw error if credit card details not found
    if (!creditCardDetails) throw {'message':'Credit card details not found', 'status':400};

    // Delete credit card details from Stripe
    const stripeDeletion = await stripe.customers.del(creditCardDetails?.customer_id);

    // Throw error if credit card details not found
    if (!stripeDeletion) throw {'message':'Failed to remove credit card details from Stripe', 'status':500};

    // Delete credit card details from the database
    const dbDeletion = await db.creditCardDetails.destroy({
      'where':{'credit_card_id':credit_card_id, 'handyman_id':handyman_id}
    });

    // Throw error if credit card details not found
    if (!dbDeletion) throw {'message':'Failed to remove credit card details from database', 'status':500};

    return {'message':'Credit card details deleted successfully'};
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error(`Error deleting credit card details: ${error}`);
    throw error;
  }
};

module.exports = {deleteCreditCardDetails};