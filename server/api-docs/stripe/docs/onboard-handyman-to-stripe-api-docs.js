const {internalServerResponse} = require('../../common-responses');

/**
 * Onboard Handyman to Stripe Connected account API Swagger Documentation
 */
const onboardHandymanToStripeAPIDocs  = {
  'post':{
    'tags':['Handyman'],
    'summary':'Onboard Handyman to Stripe Connected account',
    'description':'API to create a connected account for handyman and return the onboarding link',
    'produces':['application/json'],
    'consumes':['application/json'],
    'parameters':[
      {
        'name':'Authorization',
        'in':'header',
        'required':true,
        'description':'Bearer token for authorization',
        'schema':{
          'type':'string',
          'example':'Bearer <token>'
        }
      }
    ],
    'responses':{
      '200':{
        'description':'Stripe onboarding link object',
        'schema':{
          'type':'object',
          'properties':{
            'setupIntents':{
              'type':'object',
              'properties':{
                'stripe_account_id':{'type':'string', 'example':'acct_1RNrioCDwUsOx7A2'},
                'stripe_onboarding_url':{'type':'string', 'example':'https://connect.stripe.com/setup/e/acct_1RNrioCDwUsOx7A2/rprEqWUMTPyr'}
              }
            }
          }
        }
      },
      '400':{
        'description':'Bad Request',
        'schema':{
          'type':'object',
          'properties':{
            'error':{
              'type':'string',
              'example':'You have already completed Stripe onboarding'
            }
          }
        }
      },
      '500':internalServerResponse
    }
  }
};

module.exports = {onboardHandymanToStripeAPIDocs};