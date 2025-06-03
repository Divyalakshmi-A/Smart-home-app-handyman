const dbModel = require('../../models/db-connection');

/**
 * Determines the onboarding status of a Stripe connected account.
 *
 * @param {boolean} details_submitted - Indicates if the account details were submitted.
 * @param {boolean} charges_enabled - Indicates if the account is enabled for charges.
 * @param {boolean} payouts_enabled - Indicates if the account is enabled for payouts.
 * @param {Object} requirements - Account requirements including disabled reasons.
 * @param {string} requirements.disabled_reason - Reason why the account is disabled (if any).
 * @returns {string} Onboarding status ('Pending', 'Rejected', 'Enabled' or 'Restricted').
 */
const getOnboardingStatus = (details_submitted, charges_enabled, payouts_enabled, requirements) => {
  /**
   * Onboarding Status is set based on the following:
   *  - Pending: If `details_submitted` is false
   *  - Rejected: If any requirement is rejected (`requirements.disabled_reason` includes 'rejected')
   *  - Enabled: If both `charges_enabled` and `payouts_enabled` are true
   *  - Restricted: If none of the above but `details_submitted` is true
   */
  if (!details_submitted) return 'Pending';
  if (requirements?.disabled_reason?.includes('rejected')) return 'Rejected';
  if (charges_enabled && payouts_enabled) return 'Enabled';
  return 'Restricted';
};

/**
 * Updates the onboarding status for a Stripe account in the database.
 *
 * @param {string} stripeAccountId - Stripe Connected Account ID
 * @param {string} onboardingStatus - ('Pending', 'Rejected', 'Enabled' or 'Restricted')
 * @returns {Promise<boolean>} True if update is successful
 * @throws {Error} If the update fails or account is not found
 */
const updateStripeOnboardingStatus = async (stripeAccountId, onboardingStatus) => {
  // Initialize the DB models
  const db = await dbModel.initializeModels();

  const [creditCardDetailsUpdatedRows] = await db.creditCardDetails.update(
    {'stripe_onboarding_status':onboardingStatus},
    {
      'where':{'stripe_account_id':stripeAccountId},
      'validate':false
    }
  );

  if (creditCardDetailsUpdatedRows === 0) throw new Error(`Stripe account ID ${stripeAccountId} not found or update failed.`);

  return true;
};

module.exports = {updateStripeOnboardingStatus, getOnboardingStatus};
