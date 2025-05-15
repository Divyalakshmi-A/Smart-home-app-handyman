const {creditCardAPIDocs} = require('./docs/credit-card-api-docs');
const {createSetupIntentsAPIDocs} = require('./docs/create-setup-intents-api-docs');
const {onboardHandymanToStripeAPIDocs} = require('./docs/onboard-handyman-to-stripe-api-docs');

/**
 * Stripe API's swagger documents
 */
const stripeAPIPaths = {
  '/handyman/stripe/credit-card':creditCardAPIDocs,
  '/handyman/stripe/setup-intents':createSetupIntentsAPIDocs,
  '/handyman/stripe/onboard':onboardHandymanToStripeAPIDocs
};

module.exports = {stripeAPIPaths};