const utils = require('../../utils/stripe/update-onboarding-status');

/**
 * Handles Stripe webhook `account.updated` events to update the onboarding status
 * of a connected account based on its verification and capability status.
 *
 * Stripe sends `account.updated` events whenever the connected account's properties 
 * (like verification, charges, payouts, or requirements) change.
 * 
 * @param {object} event - Stripe event object from webhook
 * @returns {{message: string}} Success or ignored message
 * @throws Will throw if the webhook signature is invalid or processing fails
 */
const updateOnboardingStatusWebhook = async (event) => {
  try {
    if (event.type === 'account.updated') {
      const account = event.data.object;

      const {'id':stripeAccountId, charges_enabled, payouts_enabled, details_submitted, requirements} = account;

      let onboardingStatus = 'Pending';

      // Determine the onboarding status
      onboardingStatus = utils.getOnboardingStatus(details_submitted, charges_enabled, payouts_enabled, requirements);

      // Update onboarding status in the DB based on stripeAccountId
      await utils.updateStripeOnboardingStatus(stripeAccountId, onboardingStatus);

      return {'message':`Onboarding status updated for Stripe account ID: ${stripeAccountId}`};
    }

    return {'message':`Event ignored (${event.type})`};
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error in updateOnboardingStatusWebhook:', error);

    throw error;
  }
};

module.exports = {updateOnboardingStatusWebhook};
