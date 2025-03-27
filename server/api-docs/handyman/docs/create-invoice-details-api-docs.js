const {internalServerResponse, validationErrorResponse} = require('../../common-responses');

const createInvoiceDetailsAPIDocs = {
  'post':{
    'tags':['Handyman'],
    'summary':'Generate Invoice for a Completed Booking',
    'description':'API to generate an invoice for a completed booking, including service details and invoice items.',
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
        'name':'booking_id',
        'in':'path',
        'required':true,
        'description':'The unique ID of the booking for which the invoice is generated.',
        'schema':{
          'type':'string',
          'example':'12345'
        }
      },
      {
        'name':'body',
        'in':'body',
        'required':true,
        'description':'Invoice details including service details and invoice items.',
        'schema':{
          'type':'object',
          'required':['serviceDetails'],
          'properties':{
            'invoiceItems':{
              'type':'array',
              'description':'List of items included in the invoice.',
              'items':{
                'type':'object',
                'required':['item_name', 'quantity', 'unit_cost'],
                'properties':{
                  'item_name':{
                    'type':'string',
                    'example':'Camera Fixing'
                  },
                  'quantity':{
                    'type':'integer',
                    'example':2
                  },
                  'unit_cost':{
                    'type':'string',
                    'example':'99.99'
                  }
                }
              }
            },
            'serviceDetails':{
              'type':'object',
              'required':['duration', 'price_per_hour', 'due_date'],
              'properties':{
                'duration':{
                  'type':'string',
                  'example':'12.5'
                },
                'price_per_hour':{
                  'type':'string',
                  'example':'150.00'
                },
                'due_date':{
                  'type':'string',
                  'format':'date',
                  'example':'2025-12-29'
                }
              }
            }
          }
        }
      }
    ],
    'responses':{
      '200':{
        'description':'Success',
        'schema':{
          'type':'object',
          'properties':{
            'message':{
              'type':'string',
              'example':'Invoice details added successfully'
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
              'example':'Invoice generation is only allowed for completed bookings. || Due date cannot be in the past.'
            }
          }
        }
      },
      '401':{
        'description':'Unauthorized',
        'schema':{
          'type':'object',
          'properties':{
            'error':{
              'type':'string',
              'example':'Invoice already exists for this Booking ID'
            }
          }
        }
      },
      '403':{
        'description':'Forbidden',
        'schema':{
          'type':'object',
          'properties':{
            'error':{
              'type':'string',
              'example':'Booking details not found or unauthorized access.'
            }
          }
        }
      },
      '422':validationErrorResponse,
      '500':internalServerResponse
    }
  }
};

module.exports = {createInvoiceDetailsAPIDocs};
