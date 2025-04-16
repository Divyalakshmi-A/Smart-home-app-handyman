const {internalServerResponse, validationErrorResponse} = require('../../common-responses');

/**
 * Create Price Quote API Swagger Documentation
 */
const createPriceQuoteAPIDocs = {
  'post':{
    'tags':['Handyman'],
    'summary':'Create a Price Quote',
    'description':'API to create a price quote for a handyman, including quote items and details.',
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
        'name':'quote_id',
        'in':'path',
        'required':true,
        'description':'The unique ID of the quote.',
        'schema':{
          'type':'string',
          'example':'12345'
        }
      },
      {
        'name':'body',
        'in':'body',
        'required':true,
        'description':'Quote details including duration, price per hour, and quote items.',
        'schema':{
          'type':'object',
          'required':['quote_id', 'quoteDetails'],
          'properties':{
            'quoteItems':{
              'type':'array',
              'description':'List of items included in the quote.',
              'items':{
                'type':'object',
                'required':['item_name', 'unit_cost'],
                'properties':{
                  'item_name':{
                    'type':'string',
                    'example':'Battery Replacement'
                  },
                  'quantity':{
                    'type':'integer',
                    'example':2
                  },
                  'unit_cost':{
                    'type':'string',
                    'example':'49.99'
                  }
                }
              }
            },
            'quoteDetails':{
              'type':'object',
              'required':['duration', 'price_per_hour', 'valid_until'],
              'properties':{
                'duration':{
                  'type':'string',
                  'example':'2.5'
                },
                'price_per_hour':{
                  'type':'string',
                  'example':'75.00'
                },
                'valid_until':{
                  'type':'string',
                  'format':'date',
                  'example':'2025-12-29'
                },
                'description':{
                  'type':'string',
                  'example':'The total cost for the service includes labor and materials.'
                }
              }
            }
          }
        }
      }
    ],
    'responses':{
      '200':{
        'description':'Price quote details updated successfully',
        'schema':{
          'type':'object',
          'properties':{
            'message':{
              'type':'string',
              'example':'Price quote details updated successfully'
            }
          }
        }
      },
      '400':{
        'description':'Bad Request The server could not understand the request due to invalid or missing input.',
        'schema':{
          'type':'object',
          'properties':{
            'error':{
              'type':'string',
              'example':'The selected quote does not belong to this handyman. || Quote details could not be updated because the status is not Pending.'
            }
          }
        }
      },
      '409':{
        'description':'Conflict',
        'schema':{
          'type':'object',
          'properties':{
            'error':{
              'type':'string',
              'example':'A quote has already been submitted by this handyman.'
            }
          }
        }
      },
      '422':validationErrorResponse,
      '500':internalServerResponse
    }
  }
};

module.exports = {createPriceQuoteAPIDocs};