const {internalServerResponse, validationErrorResponse} = require('../../common-responses');

/**
 * Store credit card API swagger document
 */
const storeCreditCardAPIDocs = {
  'post':{
    'tags':['Handyman'],
    'summary':'Store handyman credit card details',
    'description':'Give Stripe token for credit card',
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
        'in':'body',
        'name':'body',
        'description':'Stripe Token with credit card details',
        'schema':{
          'type':'object',
          'properties':{
            'token':{
              'type':'string',
              'example':'tok_visa'
            }
          }
        }
      }
    ],
    'responses':{
      '200':{
        'description':'Successful Response',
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
        'description':'Bad Request',
        'schema':{
          'type':'object',
          'properties':{
            'error':{
              'type':'string',
              'example':'Credit card details already exists'
            }
          }
        }
      },
      '422':validationErrorResponse,
      '500':internalServerResponse
    }
  }
};

module.exports = {
  storeCreditCardAPIDocs
};