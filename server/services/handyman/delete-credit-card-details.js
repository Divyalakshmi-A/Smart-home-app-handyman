const dbModel = require('../../models/db-connection');
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

const deleteCreditCardDetails = async(credit_card_id, handyman_id) => {
  try {
    
    // Initialize database models
    const db = await dbModel.initializeModels();

    // Fetch credit card details from the database
    const creditCardDetails = await db.creditCardDetails.findOne({
      'where':{'handyman_id':handyman_id, 'credit_card_id':credit_card_id},
      'attributes':['card_id', 'customer_id']
    });
    
    // Throw error if credit card details not found
    if (!creditCardDetails) throw {'message':'Credit card details not found', 'status':404};
   
    console.log(creditCardDetails.customer_id, 'creditCardDetails');

    // Delete credit card details from Stripe
    const stripeDeletion =await stripe.customers.del(creditCardDetails?.customer_id);

    console.log(stripeDeletion, 'stripeDeletion');
    if (!stripeDeletion) throw {'message':'Failed to remove credit card details from Stripe', 'status':500};

    // Delete credit card details from the database
    const dbDeletion = await db.creditCardDetails.destroy({
      'where':{'credit_card_id':credit_card_id, 'handyman_id':handyman_id}
    });

    if (!dbDeletion) throw {'message':'Failed to remove credit card details from database', 'status':500};

    return {'message':'Credit card details deleted successfully', 'status':200};
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error(`Error deleting credit card details: ${error}`);
    throw error;
  }
};

module.exports = {deleteCreditCardDetails};