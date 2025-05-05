const {internalServerResponse, validationErrorResponse} = require('../../common-responses');

/**
 * API documentation for get specific handyman Details
 */
const getSpecificHandymanDetailsAPIDocs = {
  'get':{
    'tags':['Admin'],
    'summary':'Get Specific Handyman Details',
    'description':'API to fetch detailed information of a specific handyman, including basic info, addresses, services, certifications, portfolio, insurance details, and more.',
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
        'name':'handyman_id',
        'in':'path',
        'required':true,
        'description':'ID of the handyman whose details are to be fetched',
        'schema':{
          'type':'integer',
          'example':1
        }
      }
    ],
    'responses':{
      '200':{
        'description':'Successful response with handyman details',
        'schema':{
          'type':'object',
          'properties':{
            'handymanDetails':{
              'type':'object',
              'properties':{
                'basicInfo':{
                  'type':'object',
                  'properties':{
                    'handyman_id':{'type':'integer', 'example':1},
                    'first_name':{'type':'string', 'example':'John'},
                    'last_name':{'type':'string', 'example':'Doe'},
                    'email':{'type':'string', 'example':'john.doe@example.com'},
                    'contact_number':{'type':'string', 'example':'+1234567890'},
                    'status':{'type':'string', 'example':'Approved'}
                  }
                },
                'address':{
                  'type':'array',
                  'items':{'type':'object'},
                  'example':[
                    {
                      'address_id':101,
                      'address_line1':'123 Main Street',
                      'address_line2':'Apt 4B',
                      'state':'California',
                      'city':'Los Angeles',
                      'postal_code':'90001',
                      'country':'USA',
                      'land_mark':'Near Central Park'
                    }
                  ]
                },
                'language_Proficiency':{
                  'type':'array',
                  'items':{'type':'object'},
                  'example':[
                    {'handyman_language_id':168, 'language':'ae'},
                    {'handyman_language_id':173, 'language':'en'}
                  ]
                },
                'identity_Details':{
                  'type':'object',
                  'example':{
                    'identity_id':8,
                    'identity_number':'BCD987654323-53',
                    'identity_type_id':2,
                    'issued_date':'2019-05-20T00:00:00.000Z',
                    'expiry_date':'2029-05-20T00:00:00.000Z',
                    'file_path':'smart-home-app/handyman/documents/government-id-proof/24-771f42c1-abef-472d-93a8-010c1c6e01b4-handyman1.pdf'
                  }
                },
                'service_Details':{
                  'type':'array',
                  'items':{'type':'object'},
                  'example':[
                    {'service_id':25, 'category_id':1, 'is_active':true},
                    {'service_id':233, 'category_id':5, 'is_active':true}
                  ]
                },
                'service_Area':{
                  'type':'array',
                  'items':{'type':'object'},
                  'example':[
                    {'service_area_id':149, 'state':'California', 'city':'Alameda'},
                    {'service_area_id':158, 'state':'California', 'city':'San Diego'}
                  ]
                },
                'review_History':{
                  'type':'array',
                  'items':{'type':'object'},
                  'example':[
                    {'review_id':1, 'comment':'Name mismatched', 'type':'Profile'}
                  ]
                },
                'work_Hours':{
                  'type':'array',
                  'items':{'type':'object'},
                  'example':[
                    {'work_id':240, 'day_of_week':'Monday', 'start_time':'09:00:00', 'end_time':'18:00:00', 'is_available':true}
                  ]
                },
                'certificate_Details':{
                  'type':'array',
                  'items':{'type':'object'},
                  'example':[
                    {
                      'certificate_id':56,
                      'certification_type_id':2,
                      'certification_number':'FDKIjgu97',
                      'certificate_issued_date':'2024-09-27',
                      'certificate_expiry_date':'2025-03-21',
                      'certificate_file_path':'smart-home-app/handyman/documents/certificates/24-handyman1-24-20250320-175423.jpeg',
                      'reviewed_status':'Approved'
                    }
                  ]
                },
                'portfolio':{
                  'type':'array',
                  'items':{'type':'object'},
                  'example':[
                    {
                      'portfolio_id':2,
                      'title':'Smart Home Device Installation',
                      'description':'I Install the video doorbell camera.',
                      'portfolioMedia':[
                        {
                          'portfolio_media_id':1,
                          'portfolio_id':2,
                          'file_path':'smart-home-app/handyman/portfolio/24.1740466050125-handyman.jpg'
                        }
                      ]
                    }
                  ]
                },
                'insurance_Details':{
                  'type':'array',
                  'items':{'type':'object'},
                  'example':[
                    {
                      'insurance_id':2,
                      'policy_number':'POL789012',
                      'insurance_type_id':2,
                      'liability_proof_path':'smart-home-app/handyman/documents/24-handyman1-24.jpeg',
                      'issued_date':'2019-04-20',
                      'expiry_date':'2024-04-20',
                      'is_verified':false,
                      'comment':null
                    }
                  ]
                },
                'pricing':{
                  'type':'array',
                  'items':{'type':'object'},
                  'example':[
                    {'price_id':1, 'service_id':25, 'base_charge':'25.99', 'base_charge_type':'Hourly'}
                  ]
                },
                'work_Preference':{
                  'type':'object',
                  'example':{
                    'work_preference_id':2,
                    'same_hours_every_day':false,
                    'same_hours_week_days':true,
                    'emergency_availability':false
                  }
                },
                'license_Details':{
                  'type':'array',
                  'items':{'type':'object'},
                  'example':[
                    {
                      'license_id':25,
                      'handyman_id':24,
                      'license_number':'SER238',
                      'license_type_id':2,
                      'license_issued_date':'2021-02-03',
                      'license_expiry_date':'2026-02-02',
                      'license_file_path':'smart-home-app/handyman/documents/licenses/handyman-15.jpeg',
                      'reviewed_status':'Approved'
                    }
                  ]
                },
                'credit_Card_Details':{
                  'type':'object',
                  'example':{
                    'creditCardDetails':{
                      'id':'card_1RA6hhC87z2txC5eE0rnvM4i',
                      'object':'card',
                      'brand':'Visa',
                      'country':'US',
                      'customer':'cus_S4FCYogRDA3V6M',
                      'cvc_check':'pass',
                      'exp_month':4,
                      'exp_year':2026,
                      'fingerprint':'hik7mFcTOo1KCwI5',
                      'funding':'credit',
                      'last4':'4242',
                      'regulated_status':'unregulated',
                      'allow_redisplay':'unspecified',
                      'metadata':{}
                    }
                  }
                }
              }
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
              'example':'Invalid handyman ID'
            }
          }
        }
      },
      '404':{
        'description':'Handyman Not Found',
        'schema':{
          'type':'object',
          'properties':{
            'message':{
              'type':'string',
              'example':'Handyman not found'
            }
          }
        }
      },
      '422':validationErrorResponse,
      '500':internalServerResponse
    }
  }
};

module.exports = {getSpecificHandymanDetailsAPIDocs};