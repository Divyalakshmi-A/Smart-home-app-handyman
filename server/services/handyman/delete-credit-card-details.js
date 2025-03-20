const dbModel = require('../../models/db-connection');
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

const deleteCreditCardDetails = async (handyman_id, credit_card_id) => {
  try {
    
    // Initialize database models
    const db = await dbModel.initializeModels();

    // Fetch credit card details from the database
    const creditCardDetails = await db.creditCardDetails.findOne({
      'where':{'credit_card_id':credit_card_id, 'handyman_id':handyman_id},
      'attributes':['handyman_id', 'customer_id', 'card_id']
    });

    // Delete credit card details from Stripe
    const stripeDeletion =await stripe.customers.del(creditCardDetails?.customer_id);

    console.log(stripeDeletion,'stripeDeletion');
    if (!stripeDeletion) throw {'message':'Failed to remove credit card details from Stripe', 'status':500};

    // Delete credit card details from the database
    const dbDeletion = await db.handymanCreditCard.destroy({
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