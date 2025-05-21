const Stripe = require('stripe');

/**
 * Creates a new Stripe Connect account for onboarding a handyman.
 * This account allows the handyman to receive payments and manage their Stripe identity.
 * 
 * Stripe Connect accounts can be of type 'express', 'standard', or 'custom'.
 *
 * @param {string} emailId - Email Id of the handyman 
 * @param {string} businessType - The business type for the handyman.
 *                                Accepted values: 'individual' (sole proprietors) or 'company' (registered businesses).
 * @returns {Promise<Object>} The newly created Stripe account object.
 */
const createStripeAccount = async (emailId, businessType) => {
  try {

    const stripe = Stripe(process.env.STRIPE_SECRET_KEY);

    /**
     * - `type`:  Defaults to 'express' — simplifies onboarding with Stripe-hosted UI and dashboard access for the handyman
     * - `country`: Defaults to 'US' if not provided via environment variables
     * - `email`: The handyman’s email address, used for onboarding communications.
     * - `business_type`: Required by Stripe; can be:
     *    - individual: For sole proprietors or freelancers
     *    - company: For registered businesses or LLCs
     * - `capabilities`:
     *   - `card_payments`: This is required when using direct charges (the handyman is the merchant of record).
     *   - `transfers`: Required even with direct charges to allow fund movement from Stripe to the handyman.
     */
    const accountDetails =  await stripe.accounts.create({
      'type':process.env.STRIPE_ACCOUNT_TYPE || 'express',
      'country':process.env.STRIPE_ACCOUNT_COUNTRY || 'US',
      'email':emailId,
      'business_type':businessType,
      'capabilities':{
        'card_payments':{'requested':true},
        'transfers':{'requested':true}
      }
    });
  
    return accountDetails;
  } catch (error) {
    throw error;
  }
};

/**
 * Store or updates the Stripe account ID for a handyman in the database.
 *
 * @param {Object} db - Initialized Sequelize DB models.
 * @param {number} handymanId - Unique ID of the handyman.
 * @param {string} accountId - Stripe account ID to be saved.
 * @param {Object|null} existingCreditCardDetails - Existing credit card details for the handyman if available.
 * @returns {Promise<boolean>} Returns true after the operation is completed.
 */
const storeStripeAccountId = async (db, handymanId, accountId, existingCreditCardDetails) => {
  try {
    /**
     * Update the account id and onboarding status in existing credit card details if found
     * Otherwise create a new entry in creditCardDetails table
     */
    if (existingCreditCardDetails) 
      await existingCreditCardDetails.update({'stripe_account_id':accountId, 'stripe_onboarding_status':'Pending'});
    else 
      await db.creditCardDetails.create({
        'handyman_id':handymanId,
        'stripe_account_id':accountId,
        'stripe_onboarding_status':'Pending'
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
    const stripe = Stripe(process.env.STRIPE_SECRET_KEY);

    /**
     * The following parameters are used when creating the account link:
     * - account: The Connect account ID of the handyman.
     * - refresh_url: The URL to redirect the user to if they abandon or fail onboarding.
     * - return_url: The URL to redirect the user to upon successful onboarding completion.
     * - type: The type of link to create; here it is 'account_onboarding'.
     */
    const accountLink =  await stripe.accountLinks.create({
      'account':accountId,
      'refresh_url':`${process.env.STRIPE_ONBOARDING_REFRESH_URL}`,
      'return_url':`${process.env.STRIPE_ONBOARDING_RETURN_URL}`,
      'type':'account_onboarding'
    });
  
    return accountLink;
  } catch (error) {
    throw error;
  }
};

module.exports = {createStripeAccount, storeStripeAccountId, createStripeAccountLink};