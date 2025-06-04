const {internalServerResponse, validationErrorResponse} = require('../../common-responses');

const getHandymanInfoAPIDocs = {
  'get':{
    'tags':['Admin'],
    'summary':'Get handyman info from database.',
    'description':'Get handyman info from database with filter, top, search and limit query options.',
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
        'in':'query',
        'name':'search',
        'description':'You can give handyman_info elements (handyman_id, email_id, first_name, last_name, contact_number, alternate_contact_number and business_name)',
        'schema':{
          'type':'string',
          'example':'joe'
        }
      },
      {
        'in':'query',
        'name':'sort',
        'description':'You can add sort with some of handyman_info elements (email_id, handyman_id, first_name, last_name, year_of_experience, business_name, updatedAt, createdAt)',
        'style':'deepObject',
        'explode':true,
        'schema':{
          'type':'array',
          'items':{
            'type':'array',
            'items':{
              'type':'string',
              'example':'email_id'
            },
            'minItems':2,
            'maxItem':2
          }
        },
        'example':[['email_id', 'ASC'], ['first_name', 'DESC']]
      },
      {
        'in':'query',
        'name':'top',
        'description':'You can add top which will use handyman_id',
        'schema':{
          'type':'number',
          'example':77
        }
      },
      {
        'in':'query',
        'name':'limit',
        'description':'You can add limit which will use handyman_id',
        'schema':{
          'type':'array',
          'items':{
            'type':'number',
            'example':'1, 20'
          }
        },
        'example':['0', '20']
      },
      {
        'in':'query',
        'name':'select',
        'description':'You can add select with selected few from handyman_info elements',
        'schema':{
          'type':'array',
          'items':{
            'type':'string',
            'example':'email_id'
          }
        },
        'example':['email_id', 'first_name', 'last_name']
      },
      {
        'in':'query',
        'name':'isVerified',
        'description':'You can add isVerified which use boolean value',
        'schema':{
          'type':'boolean',
          'example':true
        }
      },
      {
        'in':'query',
        'name':'status',
        'description':'You can add status which uses enum value Pending, Approved, Rejected and Reviewed',
        'schema':{
          'type':'array',
          'items':{
            'type':'string',
            'example':'Pending'
          }
        },
        'example':['Pending', 'Approved', 'Rejected', 'Reviewed']
      }
    ],
    'responses':{
      '200':{
        'description':'Send handyman info and token to client',
        'schema':{
          'type':'object',
          'properties':{
            'handyman_info':{
              'type':'array',
              'items':{
                'type':'object',
                'properties':{
                  'handyman_id':{
                    'type':'number',
                    'example':77
                  },
                  'first_name':{
                    'type':'string',
                    'example':'bhoopesh'
                  },
                  'last_name':{
                    'type':'string',
                    'example':'T'
                  },
                  'email_id':{
                    'type':'string',
                    'example':'bhoopeshkumar.t@kaaviansys.com'
                  },
                  'password':{
                    'type':'string',
                    'example':'$2b$10$ORIErjOLa4dqKZA46rhFDejKMSM6S0Uo0Pcreq'
                  },
                  'contact_number':{
                    'type':'string',
                    'example':'(123) 456-7890'
                  },
                  'alternate_contact_number':{
                    'type':'string',
                    'example':'(098) 765-4321'
                  },
                  'is_verified':{
                    'type':'boolean',
                    'example':true
                  },
                  'status':{
                    'type':'string',
                    'enum':['Pending', 'Approved', 'Rejected', 'Reviewed']
                  },
                  'comment':{
                    'type':'string',
                    'example':'This is a text comment'
                  },
                  'profile_picture_path':{
                    'type':'string',
                    'example':'smart-home-app/handyman/documents/profile-pictures/db-ac10e827-8261-49a2-b301-752c077ce7ab.jpeg'
                  },
                  'year_of_experience':{
                    'type':'number',
                    'example':22
                  },
                  'about_me':{
                    'type':'string',
                    'example':'I’m your go-to problem-solver for all things related to home repairs and maintenance. Whether it’s fixing a leaky faucet, patching drywall, installing shelves, or even doing small electrical or plumbing jobs — I handle it all.'
                  },
                  'type':{
                    'type':'string',
                    'enum':['Individual', 'Business']
                  },
                  'is_background_check':{
                    'type':'boolean',
                    'example':true
                  },
                  'business_name':{
                    'type':'string',
                    'example':'Test Company'
                  },
                  'business_type':{
                    'type':'string',
                    'example':'LLC'
                  },
                  'referral_code':{
                    'type':'string',
                    'example':'6789'
                  },
                  'is_active':{
                    'type':'boolean',
                    'example':true
                  },
                  'createdAt':{
                    'type':'string',
                    'example':'2025-03-17T07:00:45.533Z'
                  },
                  'updatedAt':{
                    'type':'string',
                    'example':'2025-03-17T07:00:45.533Z'
                  }
                }
              }
            }
          }
        }
      },
      '400':{
        'description':'when query is added with wrong syntax',
        'schema':{
          'type':'object',
          'properties':{
            'error':{
              'type':'string',
              'example':`Top values must be in number.||
              limit[0] || limit[1] must be number.||
              Only true/false is allowed.||
              Only valid status like Pending, Approved Rejected and Reviewed are allowed.||
              Only handymanInfo elements are allowed.||
              Invalid element has been given.`
            }
          }
        }
      },
      '404':{
        'description':'Handyman data is not available in database',
        'schema':{
          'type':'object',
          'properties':{
            'error':{
              'type':'object',
              'example':'Handyman not found.'
            }
          }
        }
      },
      '500':internalServerResponse,
      '422':validationErrorResponse
    }
  }
};

module.exports = {getHandymanInfoAPIDocs};