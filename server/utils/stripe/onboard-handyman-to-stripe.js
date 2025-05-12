const Stripe = require('stripe');
const stripe = Stripe(process.env.STRIPE_SECRET_KEY);

/**
 * Creates a new Stripe account for onboarding a handyman.
 *
 * @param {String} businessType - The business type ('individual' or 'company').
 * @returns {Promise<Object>} The newly created Stripe account object.
 */
const createStripeAccount = async (businessType) => {

  const accountDetails =  await stripe.accounts.create({
    'type':process.env.STRIPE_ACCOUNT_TYPE,
    'country':process.env.STRIPE_ACCOUNT_COUNTRY,
    'business_type':businessType,
    'capabilities':{
      'card_payments':{'requested':true},
      'transfers':{'requested':true}
    }
  });

  return accountDetails;
};

/**
 * Saves or updates the Stripe account ID for a handyman in the database.
 *
 * @param {Object} db - Initialized Sequelize DB models.
 * @param {number} handymanId - Unique ID of the handyman.
 * @param {string} accountId - Stripe account ID to be saved.
 * @param {Object|null} existingCreditCardDetails - Existing credit card details for the handyman if available.
 * @returns {Promise<boolean>} Returns true after the operation is completed.
 */
const saveStripeAccountId = async (db, handymanId, accountId, existingCreditCardDetails) => {
  try {
    /**
     * Update the account id in existing card details if found
     * Otherwise create a new entry in creditCardDetails table
     */
    if (existingCreditCardDetails) 
      await existingCreditCardDetails.update({'stripe_account_id':accountId, 'stripe_onboarding_status':'not_started'});
    else 
      await db.creditCardDetails.create({
        'handyman_id':handymanId,
        'stripe_account_id':accountId,
        'stripe_onboarding_status':'not_started'
      });

    return true;
  } catch (error) {
    throw error;
  }
};

/**
 * Generates a Stripe onboarding account link for a handyman using their Stripe account ID.
 *
 * @param {string} accountId - The Stripe account ID for which the onboarding link is created.
 * @returns {Promise<Object>} The Stripe account link object containing the onboarding URL.
 */
const createStripeAccountLink = async (accountId) => {
  const accountLink =  await stripe.accountLinks.create({
    'account':accountId,
    'refresh_url':`${process.env.DEEP_LINK}/onboarding-failed`,
    'return_url':`${process.env.DEEP_LINK}/onboarding-success`,
    'type':'account_onboarding'
  });

  return accountLink;
};

module.exports = {createStripeAccount, saveStripeAccountId, createStripeAccountLink};