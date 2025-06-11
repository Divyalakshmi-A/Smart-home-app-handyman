const {internalServerResponse} = require('../../common-responses');

/**
 * Update credit card availability APIDocs swagger
 */
const updateCreditCardFlagAPIDocs = {
  'patch':{
    'tags':['Stripe'],
    'summary':'Update credit card availability status and set default payment method in Stripe.',
    'description':'Marks the handyman\'s credit card as available once it\'s added and set default payment method in Stripe.',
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
      },
      {
        'in':'path',
        'name':'setup_intent_id',
        'required':true,
        'description':'Stripe\'s Setup Intent Id',
        'schema':{
          'type':'string',
          'example':'seti_1RYk28C87z2txC5e239'
        }
      }
    ],
    'responses':{
      '200':{
        'description':'Success message',
        'schema':{
          'type':'object',
          'properties':{
            'message':{
              'type':'string',
              'example':'Credit card details added successfully'
            }
          }
        }
      },
      '400':{
        'description':'Bad request (e.g., credit card already available or not found)',
        'schema':{
          'type':'object',
          'properties':{
            'error':{
              'type':'string',
              'example':'Credit card details already available || Credit card details not found || Failed to update credit card details'
            }
          }
        }
      },
      '500':internalServerResponse
    }
  }
};

module.exports = {updateCreditCardFlagAPIDocs};
