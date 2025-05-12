const Stripe = require('stripe');

const stripe = Stripe(process.env.STRIPE_SECRET_KEY);

/**
 * Creates a new Stripe Connect account for onboarding a handyman.
 * This account allows the handyman to receive payments and manage their Stripe identity.
 * 
 * Stripe Connect accounts can be of type 'express', 'standard', or 'custom'.
 * This implementation uses 'express', which provides a streamlined onboarding experience 
 * with a hosted Stripe dashboard while giving the platform control over payout flows.
 *
 * @param {String} businessType - The business type for the handyman.
 *                                Accepted values: 'individual' (sole proprietors) or 'company' (registered businesses).
 * @returns {Promise<Object>} The newly created Stripe account object.
 */
const createStripeAccount = async (businessType) => {
  try {

    /**
     * - `type`: 'express' — simplifies onboarding with Stripe-hosted UI and dashboard access for the handyman
     * - `country`: Defaults to 'US' if not provided via environment variables
     * - `business_type`: Required by Stripe; can be:
     *    - individual: For sole proprietors or freelancers
     *    - company: For registered businesses or LLCs
     * - `capabilities.card_payments`: Requested to allow the handyman to accept card payments directly.
     *   - This is **required** when using **Direct Charges** (the handyman is the merchant of record).
     */
    const accountDetails =  await stripe.accounts.create({
      'type':process.env.STRIPE_ACCOUNT_TYPE || 'express',
      'country':process.env.STRIPE_ACCOUNT_COUNTRY || 'US',
      'business_type':businessType,
      'capabilities':{
        'card_payments':{'requested':true}
      }
    });
  
    return accountDetails;
  } catch (error) {
    throw error;
  }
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
 * Stripe requires Express or Custom account holders to complete an onboarding process
 * via a secure, hosted form. This link is used to direct the handyman to that onboarding form.
 * 
 * @param {string} accountId - The Stripe account ID for which the onboarding link is created.
 * @returns {Promise<Object>} The Stripe account link object containing the onboarding URL.
 */
const createStripeAccountLink = async (accountId) => {
  try {

    /**
     * The following parameters are used when creating the account link:
     * - account: The Connect account ID of the handyman.
     * - refresh_url: The URL to redirect the user to if they abandon or fail onboarding.
     * - return_url: The URL to redirect the user to upon successful onboarding completion.
     * - type: The type of link to create; here it is 'account_onboarding'.
     */
    const accountLink =  await stripe.accountLinks.create({
      'account':accountId,
      'refresh_url':`${process.env.DEEP_LINK}/onboarding-failed`,
      'return_url':`${process.env.DEEP_LINK}/onboarding-success`,
      'type':'account_onboarding'
    });
  
    return accountLink;
  } catch (error) {
    throw error;
  }
};

module.exports = {createStripeAccount, saveStripeAccountId, createStripeAccountLink};