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
              'item':{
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
                    'enum':['Pending', 'Approved', 'Rejected']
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
      }
    }
  }
};

module.exports = {getHandymanInfoAPIDocs};