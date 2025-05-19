const Stripe = require('stripe');

const dbmodel = require('../../models/db-connection');
const utils = require('../../utils/handyman/get-credit-card-details-by-handyman-id');

/**
 * Deletes credit card details for a specific handyman
 * @param {number} handymanId - The unique ID of the handyman
 * @returns {Object} returns a success message indicating the deletion was successful.
 */
const deleteCreditCardDetails = async (handymanId) => {
  let transaction = null;
  try {
    // Initialize Stripe
    const stripe = Stripe(process.env.STRIPE_SECRET_KEY);

    // Initialize database models
    const db = await dbmodel.initializeModels();

    // Initialize transaction
    transaction = await db.sequelize.transaction();

    // Fetch fetch credit card details from the database
    const creditCardDetails = await utils.getCreditCardDetailsByHandymanId(db, handymanId);

    // Throw error if credit card details not found
    if (!creditCardDetails || !creditCardDetails?.is_available) throw {'message':'Credit card details not found in database', 'status':400};

    // Throw error if credit card details not available
    if (creditCardDetails.is_available === false) throw {'message':'Credit card details not available', 'status':400};

    // Convert customer ID to string
    const customerId = String(creditCardDetails.customer_id);

    /**
     * Update is_available to false
     * The updation is not stored in the database until the transaction is committed
     * Stored in in-memory only
     */
    creditCardDetails.set({'is_available':false});
     
    // Throw error if no changes were made
    if (!creditCardDetails.changed()) throw {'message':'Failed to delete credit card details', 'status':400};

    /**
     * Save changes to the database
     * When changes have been made
     */
    await creditCardDetails.save({transaction});

    // Fetch payment method ID from Stripe by customer ID
    const paymentMethods = await stripe.paymentMethods.list({
      'customer':customerId,
      'type':'card',
      'limit':1
    });

    // Throw error if payment method details not found
    if (!paymentMethods.data || paymentMethods.data.length === 0) throw {'message':'Credit card details not found in Stripe', 'status':400};
    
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
    if (!stripeDeletion?.id) throw {'message':'Failed to delete credit card details from Stripe', 'status':400};

    // Commit transaction
    await transaction.commit();

    return {'message':'Credit card details deleted successfully'};
  } catch (error) {
    if (transaction) await transaction.rollback();
    // eslint-disable-next-line no-console
    console.log('Error deleting credit card details: ', error);
    throw error;
  }
};

module.exports = {deleteCreditCardDetails};
