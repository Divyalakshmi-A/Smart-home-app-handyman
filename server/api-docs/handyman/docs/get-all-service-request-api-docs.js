const {internalServerResponse, validationErrorResponse} = require('../../common-responses');

/**
 * Get All Service Request Details API swagger document
 */
const getAllServiceRequestDetailsAPIDocs = {
  'get':{
    'tags':['Handyman'],
    'summary':'Get All Service Request Details',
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
      },
      {
        'name':'status',
        'in':'query',
        'required':true,
        'description':'The status of the service requests to fetch.',
        'schema':{
          'type':'string',
          'example':'Pending'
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
                    'example':16,
                    'description':'The ID of the booking'
                  },
                  'user_id':{
                    'type':'integer',
                    'example':1,
                    'description':'The ID of the user'
                  },
                  'user_name':{
                    'type':'string',
                    'example':'John Doe',
                    'description':'The name of the user'
                  },
                  'description':{
                    'type':'string',
                    'example':null,
                    'description':'The description of the booking'
                  },
                  'title':{
                    'type':'string',
                    'example':'AC Installation',
                    'description':'The title of the booking'
                  },
                  'booking_status':{
                    'type':'string',
                    'example':'Service Completed',
                    'description':'The status of the booking'
                  },
                  'address_line1':{
                    'type':'string',
                    'example':'123 dummy st',
                    'description':'The first line of the address'
                  },
                  'address_line2':{
                    'type':'string',
                    'example':'5th avenue',
                    'description':'The second line of the address'
                  },
                  'address_city':{
                    'type':'string',
                    'example':'NY',
                    'description':'The city of the address'
                  },
                  'country':{
                    'type':'string',
                    'example':'USA',
                    'description':'The country of the address'
                  },
                  'zip_code':{
                    'type':'string',
                    'example':'1001',
                    'description':'The ZIP code of the address'
                  },
                  'land_mark':{
                    'type':'string',
                    'example':'near park',
                    'description':'The land mark of the address'
                  },
                  'contact_number':{
                    'type':'string',
                    'example':'1234567890',
                    'description':'The contact number of the user'
                  },
                  'alternate_contact_number':{
                    'type':'string',
                    'example':'0987654321',
                    'description':'The alternate contact number of the user'
                  },
                  'service_date':{
                    'type':'string',
                    'example':'2025-02-09',
                    'description':'The service date'
                  },
                  'service_names':{
                    'type':'array',
                    'items':{
                      'type':'string',
                      'example':'Smart Home Device Installation & setup',
                      'description':'The names of the services booked'
                    }
                  },
                  'handyman_pricing':{
                    'type':'string',
                    'example':'50',
                    'description':'The pricing for the handyman services'
                  },
                  'charge_type':{
                    'type':'string',
                    'example':'Hourly',
                    'description':'The type of charge (e.g., Hourly, Fixed)'
                  },
                  'invoice_details':{
                    'type':'object',
                    'properties':{
                      'invoice_id':{
                        'type':'integer',
                        'example':1,
                        'description':'The ID of the invoice'
                      },
                      'duration':{
                        'type':'string',
                        'example':'5',
                        'description':'The duration of the invoice'
                      },
                      'price_per_hour':{
                        'type':'string',
                        'example':'100',
                        'description':'The price per hour of the invoice'
                      },
                      'tax':{
                        'type':'string',
                        'example':'10',
                        'description':'The tax amount'
                      },
                      'total_amount':{
                        'type':'string',
                        'example':'110',
                        'description':'The total amount of the invoice'
                      },
                      'payment_status':{
                        'type':'string',
                        'example':'Paid',
                        'description':'The payment status of the invoice'
                      },
                      'invoice_items':{
                        'type':'array',
                        'items':{
                          'type':'object',
                          'properties':{
                            'quantity':{
                              'type':'integer',
                              'example':1,
                              'description':'The quantity of the invoice item'
                            },
                            'item_name':{
                              'type':'string',
                              'example':'Smart Home Device Installation & setup',
                              'description':'The name of the invoice item'
                            },
                            'unit_cost':{
                              'type':'string',
                              'example':'100',
                              'description':'The unit cost of the invoice item'
                            },
                            'total_cost':{
                              'type':'string',
                              'example':'100',
                              'description':'The total cost of the invoice item'
                            }
                          }
                        }
                      }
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