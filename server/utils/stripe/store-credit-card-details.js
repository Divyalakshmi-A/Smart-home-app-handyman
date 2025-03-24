const Stripe = require('stripe');

/**
 * Stores credit card details in the database
 *
 * @param {Object} handymanDetail - Handyman details including handyman_id, customer_id, and card_id.
 * @param {Object} db - Database instance for storing credit card details.
 * @returns {Promise<Object>} - The stored credit card record.
 * @throws {Error} - Throws an error if database storage fails.
 */
const storeCreditCardInDb = async(handymanDetail, db) => {
  try {
    const storeCreditCard = await db.creditCardDetails.create({
      'handyman_id':handymanDetail?.handyman_id,
      'customer_id':handymanDetail?.customer_id,
      'card_id':handymanDetail?.card_id
    });
    return storeCreditCard;
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error storing credit card details in db', error);

    // If database storage fails, remove the credit card from Stripe to maintain consistency
    await stripe.customers.del(handymanDetail.customer_id)
      // eslint-disable-next-line no-console
      .then(() => console.log(`${handymanDetail.customer_id} has been removed from Stripe`))
      // eslint-disable-next-line no-console
      .catch(() => console.log('Failed to remove'));
    throw error;
  }
};

/**
 * Creates a customer in Stripe and stores their credit card details in the database
 *
 * @param {Object} handymanDetail - Handyman details including first_name and email_id.
 * @param {Object} db - Database instance for storing credit card details.
 * @param {string} token - Stripe token representing the credit card.
 * @returns {Promise<Object>} - Success message with status code.
 * @throws {Error} - Throws an error if Stripe or database operations fail.
 */
const storeCreditCardDetails = async (handymanDetail, db, token) => {
  try {
    const stripe = Stripe(process.env.STRIPE_SECRET_KEY);
    
    // Create customer in stripe and add credit card details using source.
    const customer = await stripe.customers.create({
      'name':handymanDetail?.first_name,
      'email':handymanDetail?.email_id,
      'source':token
    });

    // Save customer and card IDs to handyman details
    handymanDetail.customer_id = customer?.id;
    handymanDetail.card_id = customer?.default_source;

    // Store customer id and credit card id in the database
    const storeCreditCardResponse = await storeCreditCardInDb(handymanDetail, db);

    if (storeCreditCardResponse) return {'message':'Credit card details added successfully', 'status':200};

  } catch (error) {
    // eslint-disable-next-line no-console
    console.log(`Error creating customer in stripe ${error}`);
    throw error;
  }
};

/**
 * Validates if a handyman's credit card details is already stored in the database.
 *
 * @param {Object} handymanDetails - Handyman details containing handyman_id.
 * @param {Object} db - Database instance to check for existing credit card details.
 * @returns {Promise<boolean>} - True if the credit card exists, false otherwise.
 * @throws {Error} - Throws an error if database query fails or card already exists.
 */
const validateCreditCard = async (handymanDetails, db) => {
  try {
    const checkIsCreditCardExists = await db.creditCardDetails.findOne({
      'where':{
        'handyman_id':handymanDetails.handyman_id
      }
    });

    if (checkIsCreditCardExists) throw {'message':'Credit card details already exists', 'status':400};

    // Returns true if card exists, false otherwise
    return !!checkIsCreditCardExists;
  } catch (error) {
    throw error;
  }
};

module.exports = {storeCreditCardDetails, validateCreditCard};
