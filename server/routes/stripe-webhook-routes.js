const {updateOnboardingStatusWebhookAPI} = require('../controller/stripe/update-onboarding-status-api');

/**
 * Register the Stripe webhook routes
 * 
 * @param {import('express').Express} app - The Express application instance.
 * @param {import('body-parser').BodyParser} bodyParser - The bodyParser, used to apply raw parsing middleware.
 */
const stripeWebhookRoutes = (app, bodyParser) => {

  // Webhook to update the stripe onboarding status 
  app.post('/api/handyman/stripe/connected-account/webhook', bodyParser.raw({'type':'application/json'}), updateOnboardingStatusWebhookAPI);

};

module.exports = {stripeWebhookRoutes};