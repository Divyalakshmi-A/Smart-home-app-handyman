const {internalServerResponse, validationErrorResponse} = require('../../../common-responses');

/**
 * Delete Credit Card Details API Swagger Documentation
 */
const deleteCreditCardDetailsAPIDocs = {
  'delete':{
    'tags':['Handyman'],
    'summary':'Delete credit card details for a specific handyman',
    'description':'Delete a specific credit card entry from the database and Stripe if it belongs to the given handyman.',
    'produces':['application/json'],
    'parameters':[
      {
        'name':'credit_card_id',
        'in':'path',
        'description':'ID of the credit card to be deleted',
        'required':true,
        'type':'string'
      },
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
        'description':'Credit card details deleted successfully',
        'schema':{
          'type':'object',
          'properties':{
            'message':{
              'type':'string',
              'example':'Credit card details deleted successfully.'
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
              'example':'Credit card details not found.'
            }
          }
        }
      },
      '422':validationErrorResponse,
      '500':internalServerResponse
    }
  }
};

module.exports = {deleteCreditCardDetailsAPIDocs};
