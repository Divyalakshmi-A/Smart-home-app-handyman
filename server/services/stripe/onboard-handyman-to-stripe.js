const dbmodel = require('../../models/db-connection');
const utils = require('../../utils/stripe/onboard-handyman-to-stripe');
const {getCreditCardDetailsByHandymanId} = require('../../utils/handyman/get-credit-card-details-by-handyman-id');

/**
 * Onboards a handyman to Stripe Express.
 *
 * - Checks if the handyman already has a Stripe account.
 * - If not, creates a new Stripe Express account.
 * - Stores the Stripe account ID in the database.
 * - Generates a Stripe onboarding link and returns it.
 * 
 * @param {number} handymanId - Unique identifier of the handyman.
 * @param {string} emailId - Email Id of the handyman.
 * @param {string} businessType - Business type of the handyman (Individual || Business)
 * @returns {Promise<{ stripe_account_id: string, stripe_onboarding_url: string }>} An object containing the Stripe account ID and onboarding URL.
 * @throws Will throw an error if onboarding fails at any step.
 */
const onboardHandymanToStripe = async (handymanId, emailId, businessType) => {
  try {
    const db = await dbmodel.initializeModels();

    // Get existing credit card details (if any) for the handyman
    const creditCardDetails = await getCreditCardDetailsByHandymanId(db, handymanId);

    if (creditCardDetails?.stripe_onboarding_status === 'Enabled' || creditCardDetails?.stripe_onboarding_status === 'Complete') 
      throw {'status':400, 'message':'You have already completed stripe onboarding'};

    // Check if a Stripe account already exists
    let accountId = creditCardDetails?.stripe_account_id;
    
    // Map input to Stripe-compliant business type
    const stripeBusinessType = (businessType === 'Business') ? 'company' : 'individual';

    // If no Stripe account exists, create a stripe account and save it to the DB
    if (!accountId) {
      const account = await utils.createStripeAccount(emailId, stripeBusinessType);
      accountId = account?.id;

      if (!accountId) throw new Error('Failed to create stripe connected account');
      
      // Store the Stripe account ID in the database
      await utils.storeStripeAccountId(db, handymanId, accountId, creditCardDetails);
    }

    // Generate a Stripe account onboarding link
    const accountLink = await utils.createStripeAccountLink(accountId);

    if (!accountLink || !accountLink?.url) throw new Error('Failed to generate stripe onboarding link');

    return {'stripe_account_id':accountId, 'stripe_onboarding_url':accountLink.url};
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error in onboardHandymanToStripe:', error);
    throw error;
  }
};

module.exports = {onboardHandymanToStripe};
