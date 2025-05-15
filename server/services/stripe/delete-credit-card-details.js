const Stripe = require('stripe');

const dbmodel = require('../../models/db-connection');

/**
 * Deletes credit card details for a specific handyman
 * @param {number} handymanId - The unique ID of the handyman
 * @returns {Object} returns a success message indicating the deletion was successful.
 */
const deleteCreditCardDetails = async (handymanId) => {
  try {
    // Initialize Stripe
    const stripe = Stripe(process.env.STRIPE_SECRET_KEY);

    // Initialize database models
    const db = await dbmodel.initializeModels();

    // Fetch customer ID, and is_available from DB
    const creditCardDetails = await db.creditCardDetails.findOne({
      'where':{'handyman_id':handymanId},
      'attributes':['customer_id', 'is_available']
    });

    // Throw error if credit card details not found
    if (!creditCardDetails) throw {'message':'Credit card details not found in database', 'status':400};

    // Throw error if credit card details not available
    if (creditCardDetails.is_available === false) throw {'message':'Credit card details not available', 'status':400};

    // Convert customer ID to string
    const customerId = String(creditCardDetails.customer_id);

    // Fetch payment method ID from Stripe by customer ID
    const paymentMethods = await stripe.paymentMethods.list({
      'customer':customerId,
      'type':'card'
    });

    // Throw error if payment method with type card not found
    if (!paymentMethods.data || paymentMethods.data.length === 0) {
      throw {'message':'Credit card details not found in Stripe', 'status':400};
    }
    /**
     * Convert payment method ID to string
     * Sometimes payment method ID is returned as an object or any other data type
     * Hence converting it to string to avoid errors
     * For deletion the payment method ID should be a string
     */
    const paymentMethodId = String(paymentMethods.data[0]?.id);

    // Delete payment method from Stripe
    const stripeDeletion = await stripe.paymentMethods.detach(paymentMethodId);

    // Throw error if credit card details not deleted in stripe
    if (!stripeDeletion) throw {'message':'Failed to delete credit card details from Stripe', 'status':400};

    // Update is_available to false
    const updatedCreditCardDetails = await db.creditCardDetails.update({
      'is_available':false
    }, {
      'where':{'handyman_id':handymanId, 'customer_id':creditCardDetails.customer_id}
    });

    // Throw error if credit card details not updated in db
    if (!updatedCreditCardDetails) throw {'message':'Failed to update credit card details in database', 'status':400};

    return {'message':'Credit card details deleted successfully'};
  } catch (error) {
    // eslint-disable-next-line no-console
    console.log('Error deleting credit card details: ', error);
    throw error;
  }
};

module.exports = {deleteCreditCardDetails};
