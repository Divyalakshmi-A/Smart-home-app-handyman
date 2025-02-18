const {internalServerResponse, validationErrorResponse} = require('../../common-responses');

/**
 * Get Service Request Details API swagger document
 */
const getAllServiceRequestDetailsAPIDocs = {
  'get':{
    'tags':['Handyman'],
    'summary':'Get Service Request Details',
    'description':'Fetches all service request details for a handyman where status is "Pending".',
    'produces':['application/json'],
    'parameters':[
      {
        'name':'Authorization',
        'in':'header',
        'required':true,
        'description':'Bearer token for authorization',
        'schema':{
          'type':'String',
          'example':'Bearer <token>'
        }
      }
    ],
    'responses':{
      '200':{
        'description':'Successful Response',
        'schema':{
          'type':'object',
          'properties':{
            'serviceRequestDetails':{
              'type':'array',
              'items':{
                'type':'object',
                'properties':{
                  'booking_id':{
                    'type':'integer',
                    'example':3,
                    'description':'The ID of the booking'
                  },
                  'user_id':{
                    'type':'integer',
                    'example':2,
                    'description':'The ID of the user'
                  },
                  'user_name':{
                    'type':'string',
                    'example':'Jane Smith',
                    'description':'The name of the user'
                  },
                  'description':{
                    'type':'string',
                    'example':null,
                    'description':'The description of the booking'
                  },
                  'address_line1':{
                    'type':'string',
                    'example':'789 Oak St',
                    'description':'The first line of the address'
                  },
                  'address_line2':{
                    'type':'string',
                    'example':'N/A',
                    'description':'The second line of the address'
                  },
                  'address_city':{
                    'type':'string',
                    'example':'New York',
                    'description':'The city of the address'
                  },
                  'country':{
                    'type':'string',
                    'example':'USA',
                    'description':'The country of the address'
                  },
                  'zip_code':{
                    'type':'string',
                    'example':'10001',
                    'description':'The ZIP code of the address'
                  },
                  'contact_number':{
                    'type':'string',
                    'example':'555-666-7777',
                    'description':'The contact number of the user'
                  },
                  'alternate_contact_number':{
                    'type':'string',
                    'example':'N/A',
                    'description':'The alternate contact number of the user'
                  },
                  'service_time':{
                    'type':'string',
                    'example':'09:00:00',
                    'description':'The service time'
                  },
                  'service_date':{
                    'type':'string',
                    'example':'2025-02-20',
                    'description':'The service date'
                  },
                  'service_names':{
                    'type':'array',
                    'items':{
                      'type':'string',
                      'example':'Network & Connectivity',
                      'description':'The names of the services booked'
                    }
                  }
                }
              }
            }
          }
        }
      },
      '500':internalServerResponse,
      '422':validationErrorResponse
    }
  }
};

module.exports = {getAllServiceRequestDetailsAPIDocs};