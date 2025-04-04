const {internalServerResponse, validationErrorResponse} = require('../../common-responses');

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
                'required':['item_name', 'unit_cost', 'quantity'],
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
        'description':'Quote details added successfully.',
        'schema':{
          'type':'object',
          'properties':{
            'message':{
              'type':'string',
              'example':'Quote details added successfully'
            }
          }
        }
      },
      '400':{
        'description':'Invalid Request',
        'schema':{
          'type':'object',
          'properties':{
            'error':{
              'type':'string',
              'example':'Quote ID 7 does not belong to handyman ID 15'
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
              'example':'This handyman has already provided a quote for this quote ID.'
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