const Stripe = require('stripe');

const stripe = Stripe(process.env.STRIPE_SECRET_KEY);

/**
 * Fetches the current Stripe account status.
 * 
 * @param {string} accountId - The Stripe connected account ID.
 * @returns {Promise<object>} An object containing status flags and account info.
 */
const getConnectedAccountStatus = async (accountId) => {
  try {
    const account = await stripe.accounts.retrieve(accountId);
    return {
      'details_submitted':account.details_submitted,
      'charges_enabled':account.charges_enabled,
      'payouts_enabled':account.payouts_enabled,
      'requirements':account.requirements,
      'status':account
    };
  } catch (error) {
    throw new Error(`Failed to retrieve Stripe account: ${  error.message}`);
  }
};

module.exports = {getConnectedAccountStatus};