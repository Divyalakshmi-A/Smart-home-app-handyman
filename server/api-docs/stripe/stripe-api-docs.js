const {creditCardAPIDocs} = require('./docs/credit-card-api-docs');
const {createSetupIntentsAPIDocs} = require('./docs/create-setup-intents-api-docs');
const {onboardHandymanToStripeAPIDocs} = require('./docs/onboard-handyman-to-stripe-api-docs');
const {updateCreditCardFlagAPIDocs} = require('./docs/update-credit-card-flag-api-docs');


/**
 * Stripe API's swagger documents
 */
const stripeAPIPaths = {
  '/handyman/stripe/credit-card':creditCardAPIDocs,
  '/handyman/stripe/setup-intents':createSetupIntentsAPIDocs,
  '/handyman/stripe/onboard':onboardHandymanToStripeAPIDocs,
  '/handyman/stripe/credit-card-flag/{setup_intent_id}':updateCreditCardFlagAPIDocs
};

module.exports = {stripeAPIPaths};