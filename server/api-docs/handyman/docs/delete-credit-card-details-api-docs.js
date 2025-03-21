const {internalServerResponse, validationErrorResponse} = require('../../common-responses');

/**
 * Delete Credit Card Details API Swagger Documentation
 */
const deleteCreditCardDetailsAPIDocs = {
  'delete':{
    'tags':['Handyman'],
    'summary':'Delete credit card details for a specific handyman',
    'description':'Deletes a specific credit card entry from the database and Stripe if it belongs to the given handyman.',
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
      '404':{
        'description':'Credit card not found or does not belong to the specified handyman',
        'schema':{
          'type':'object',
          'properties':{
            'status':{
              'type':'integer',
              'example':404
            },
            'message':{
              'type':'string',
              'example':'Credit card not found or does not belong to the specified handyman.'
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
