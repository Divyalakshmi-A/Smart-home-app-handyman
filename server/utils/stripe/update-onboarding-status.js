const dbModel = require('../../models/db-connection');

/**
 * Updates the onboarding status for a Stripe account in the database.
 *
 * @param {string} stripeAccountId - Stripe Connected Account ID
 * @param {string} onboardingStatus - One of ['Pending', 'Enabled', 'Rejected', 'Restricted']
 * @returns {Promise<boolean>} True if update is successful
 * @throws {Error} If the update fails or account is not found
 */
const updateStripeOnboardingStatus = async (stripeAccountId, onboardingStatus) => {
  // Initialize the DB models
  const db = await dbModel.initializeModels();

  const [updatedRows] = await db.creditCardDetails.update(
    {'stripe_onboarding_status':onboardingStatus},
    {
      'where':{'stripe_account_id':stripeAccountId},
      'validate':false
    }
  );

  if (updatedRows === 0) throw new Error(`Stripe account ID ${stripeAccountId} not found or update failed.`);

  return true;
};

module.exports = {updateStripeOnboardingStatus};
