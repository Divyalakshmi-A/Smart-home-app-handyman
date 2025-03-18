const {internalServerResponse, validationErrorResponse} = require('../../common-responses');

/**
 * Get Specific booking details for Handyman  swagger document
 */

const getspecificbookinghandyman = {
  'get':{
    'tags':['Handyman'],
    'summary':'Get specific booking details of handyman',
    'description':'Fetches detailed information of handyman specific booking ',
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
      },
      {
        'in':'path',
        'name':'booking_id',
        'required':true,
        'description':'Booking id of handyman',
        'schema':{
          'type':'string',
          'example':'2'
        }
      }
    ],
    'responses':{
      '200':{
        'description':'Successful Response',
        'schema':{
          'type':'object',
          'properties':{
            'booking_id':{'type':'integer', 'example':2},
            'user_id':{'type':'integer', 'example':2},
            'service_id':{'type':'integer', 'example':23},
            'address_line1':{'type':'string', 'example':'456 Elm St'},
            'address_line2':{'type':'string', 'example':'Suite 2A'},
            'address_state':{'type':'string', 'example':'Texas'},
            'address_city':{'type':'string', 'example':'Houston'},
            'first_name':{'type':'string', 'example':'Poomathi'},
            'last_name':{'type':'string', 'example':'K'},
            'country':{'type':'string', 'example':'USA'},
            'zip_code':{'type':'string', 'example':'77002'},
            'contact_number':{'type':'string', 'example':'321-654-0987'},
            'alternate_contact_number':{'type':'string', 'example':'654-321-7890'},
            'service_date':{'type':'string', 'format':'date', 'example':'2025-02-18'},
            'createdAt':{'type':'string', 'format':'date-time', 'example':'2025-02-11T06:15:05.477Z'},
            'comment':{'type':'string', 'nullable':true},
            'updatedAt':{'type':'string', 'format':'date-time', 'example':'2025-02-11T06:15:05.477Z'},
            'description':{'type':'string', 'nullable':true},
            'booking_status':{'type':'string', 'example':'Completed'},
            'service_name':{'type':'string', 'example':'Network & Connectivity'},
            'invoice_details':{
              'type':'object',
              'properties':{
                'invoice_id':{'type':'integer', 'example':2},
                'amount':{'type':'string', 'example':'150'},
                'payment_status':{'type':'string', 'example':'Pending'},
                'total_amount':{'type':'string', 'example':'165'},
                'due_date':{'type':'string', 'nullable':true},
                'tax':{'type':'string', 'example':'15'},
                'payment_details':{
                  'type':'object',
                  'properties':{
                    'payment_id':{'type':'integer', 'example':2},
                    'amount':{'type':'string', 'example':'200'},
                    'payment_method':{'type':'string', 'example':'paypal'},
                    'transaction_date':{'type':'string', 'format':'date', 'example':'2025-02-12'},
                    'transaction_number':{'type':'string', 'example':'189320166'}
                  }
                },
                'invoice_cost_breakdown':{
                  'type':'array',
                  'items':{
                    'type':'object',
                    'properties':{
                      'description':{'type':'string', 'example':'material charge'},
                      'amount':{'type':'string', 'example':'80'}
                    }
                  }
                }
              }
            },
            'user_rating':{
              'type':'array',
              'items':{
                'type':'object',
                'properties':{
                  'user_first_name':{'type':'string', 'example':'Jane'},
                  'user_last_name':{'type':'string', 'example':'Smith'},
                  'rating':{'type':'string', 'example':'5.00'},
                  'review':{'type':'string', 'example':'good working nice'},
                  'review_created_at':{'type':'string', 'format':'date-time', 'example':'2025-02-11T06:55:55.872Z'}
                }
              }
            }
          }
        }
      },
      '500':internalServerResponse,
      '422':validationErrorResponse,
      '404':{
        'description':'Not found',
        'schema':{
          'type':'object',
          'properties':{
            'error':{
              'type':'string',
              'example':'Booking not found for this Handyman'
            }
          }
        }
      }
    }
  }
};

module.exports = {getspecificbookinghandyman};