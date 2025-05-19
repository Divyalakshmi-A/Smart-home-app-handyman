const {internalServerResponse} = require('../../common-responses');

/**
 * Update credit card availability APIDocs swagger
 */
const updateCreditCardFlagAPIDocs = {
  'patch':{
    'tags':['Handyman'],
    'summary':'Update credit card availability status',
    'description':'Marks the handyman’s credit card as available once it’s added and not already available.',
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
        'description':'Success message',
        'schema':{
          'type':'object',
          'properties':{
            'message':{
              'type':'string',
              'example':'Credit card details updated successfully'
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
