const {internalServerResponse} = require('../../common-responses');

/**
 * Delete Credit Card Details API Swagger Documentation
 */
const deleteCreditCardDetailsAPIDocs = {
  'tags':['Handyman'],
  'summary':'Delete credit card details for a specific handyman',
  'description':'Delete a specific credit card entry from the database and Stripe if it belongs to the given handyman.',
  'produces':['application/json'],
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
            'example':'Credit card details not found in database || Credit card details not available || Credit card details not found in stripe || Failed to delete credit card details from Stripe || Failed to update credit card details in database.'
          }
        }
      }
    },
    '500':internalServerResponse
  }
};

module.exports = {deleteCreditCardDetailsAPIDocs};
