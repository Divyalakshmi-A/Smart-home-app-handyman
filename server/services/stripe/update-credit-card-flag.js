const Stripe = require('stripe');

const dbModel = require('../../models/db-connection');

/**
 * Updates the Stripe customer’s default payment method using SetupIntent,
 * and sets the credit card availability flag in the database.
 * 
 * @param {number} handyman_id - The unique ID of the handyman
 * @param {string} setup_intent_id - Stripe SetupIntent ID returned from frontend after confirmation.
 * @returns {Promise<Object>} Result message indicating success or failure.
 * @throws Will throw an error if update fails or if credit card is already available.
 */
const updateCreditCardFlag = async (handyman_id, setup_intent_id) => {
  try {
    // Initialize Stripe with the secret key
    const stripe = Stripe(process.env.STRIPE_SECRET_KEY);

    // Initialize database models
    const db = await dbModel.initializeModels();

    // Check if credit card details exist
    const handyman = await db.creditCardDetails.findOne({'where':{handyman_id}, 'attributes':['is_available']});

    // Throw error if credit card details not found
    if (!handyman) throw {'message':'Credit card details not found', 'status':400};

    // Throw error if credit card details already available
    if (handyman.is_available === true) throw {'message':'Credit card details already available', 'status':400};
    
    // Retrieve SetupIntent to get the payment method
    const setupIntent = await stripe.setupIntents.retrieve(setup_intent_id);

    if (!setupIntent) throw {'message':'Invalid setup intent Id', 'status':400};
    
    // Set the retrieved payment method as default for the customer
    await stripe.customers.update(setupIntent.customer, {
      'invoice_settings':{
        'default_payment_method':setupIntent.payment_method
      }
    });

    // Update the credit card availability 
    const updateCreditCard = await db.creditCardDetails.update({'is_available':true}, {'where':{handyman_id}, 'validate':false});

    // Throw error if credit card details not updated
    if (!updateCreditCard) throw {'message':'Failed to update credit card details', 'status':400};

    return {'message':'Credit card details added successfully'};
  } catch (error) {
    // eslint-disable-next-line no-console
    console.log('Error updating credit card details: ', error);
    throw error;
  }
};

module.exports = {updateCreditCardFlag};