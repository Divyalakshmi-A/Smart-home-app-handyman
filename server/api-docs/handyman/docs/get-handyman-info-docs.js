const {internalServerResponse, validationErrorResponse} = require('../../common-responses');

/**
 * Get Handyman Info API swagger document
 */
const getHandymanInfoAPIDocs = {
  'get':{
    'tags':['Handyman'],
    'summary':'Get Handyman Information',
    'description':'Fetches detailed information about a specific handyman.',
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
      }
    ],
    'responses':{
      '200':{
        'description':'Successful Response',
        'schema':{
          'type':'object',
          'properties':{
            'handyman_info':{
              'type':'object',
              'properties':{
                'handyman_id':{'type':'integer', 'example':23},
                'first_name':{'type':'string', 'example':'Poomathi'},
                'last_name':{'type':'string', 'example':'kumar'},
                'email':{'type':'string', 'example':'poomathi.k@kaaviansys.com'},
                'comment':{'type':'string', 'example':'Good Handyman'},
                'contact_number':{'type':'string', 'example':'(123) 456-7890'},
                'alternate_contact_number':{'type':'string', 'example':'(123) 456-7890'},
                'profile_picture_path':{'type':'string', 'example':'smart-home-app/handyman/profile-pictures/default_pfp.jpg'},
                'years_of_experience':{'type':'integer', 'example':1},
                'about_me':{'type':'string', 'example':'Experienced handyman specializing in repairs, maintenance, and smart home device installations, delivering reliable and efficient service for homes and businesses.'},
                'status':{'type':'string', 'example':'Approved'},
                'business_name':{'type':'string', 'example':'null'},
                'business_type':{'type':'string', 'example':'null'},
                'referral_code':{'type':'string', 'example':'null'},
                'type':{'type':'string', 'example':'Individual'}             
              }
            },
            'identityDetails':{
              'type':'object',
              'properties':{
                'identity_id':{'type':'integer', 'example':7},
                'identity_number':{'type':'string', 'example':'A1234567'},
                'issued_date':{'type':'string', 'example':'2020-01-15T00:00:00.000Z'},
                'expiry_date':{'type':'string', 'example':'2025-01-15T00:00:00.000Z'},
                'file_path':{'type':'string', 'example':'uploads/identity/23-id.jpg'},
                'identity_type_id':{'type':'integer', 'example':1},
                'identity_type':{'type':'string', 'example':'Driver License'}
              }
            },
            'licenseDetails':{
              'type':'array',
              'items':{
                'type':'object',
                'properties':{
                  'license_id':{'type':'integer', 'example':5},
                  'license_number':{'type':'string', 'example':'LIC11223'},
                  'license_issued_date':{'type':'string', 'example':'2021-10-08'},
                  'license_expiry_date':{'type':'string', 'example':'2026-10-08'},
                  'license_file_path':{'type':'string', 'example':'smart-home-app/handyman/documents/licenses/23-handyman1.jpg'},
                  'is_verified':{'type':'boolean', 'example':true},
                  'comment':{'type':'string', 'example':'null'},
                  'license_type_id':{'type':'integer', 'example':2},
                  'license_type':{'type':'string', 'example':'C-10'}
                }
              }
            },
            'services':{
              'type':'array',
              'items':{
                'type':'object',
                'properties':{
                  'service_id':{'type':'integer', 'example':24},
                  'is_active':{'type':'boolean', 'example':true},
                  'category_id':{'type':'integer', 'example':1},
                  'category':{'type':'string', 'example':'Smart Home Device Installation & setup'},
                  'file_path':{'type':'string', 'example':'smart-home-app/handyman/services/smart-home-device-installation-setup.svg'},
                  'price_id':{'type':'integer', 'example':null},
                  'base_charge':{'type':'number', 'example':null},
                  'base_charge_type':{'type':'string', 'example':null}
                }
              }
            },
            'service_areas':{
              'type':'array',
              'example':[
                {
                  'service_area_id':1,
                  'city':'Los Angeles',
                  'state':'California'
                },
                {
                  'service_area_id':31,
                  'city':'Sacramento',
                  'state':'California'
                },
                {
                  'service_area_id':33,
                  'city':'San Diego',
                  'state':'California'
                },
                {
                  'service_area_id':34,
                  'city':'San Jose',
                  'state':'California'
                },
                {
                  'service_area_id':35,
                  'city':'Sacramento',
                  'state':'California'
                }
              ]
            },
            'language_proficiencies':{
              'type':'array',
              'example':[
                {
                  'language_id':7,
                  'language':'English' 
                },
                {
                  'language_id':8,
                  'language':'Spanish'
                }
              ]
            },
            'portfolio':{
              'type':'object',
              'properties':{
                'portfolio_id':{'type':'integer', 'example':1},
                'title':{'type':'string', 'example':'Smart Home Device Installation & setup'},
                'file_path':{'type':'string', 'example':'smart-home-app/handyman/portfolio/23-portfolio1.jpg'},
                'description':{'type':'string', 'example':'Smart Home Device Installation & setup'}
              }
            },
            'work_hours':{
              'type':'array',
              'example':[
                {
                  'work_id':230,
                  'handyman_id':23,
                  'day_of_week':'Monday',
                  'start_time':'08:00:00',
                  'end_time':'17:00:00',
                  'is_available':true
                },
                {
                  'work_id':231,
                  'handyman_id':23,
                  'day_of_week':'Tuesday',
                  'start_time':'08:00:00',
                  'end_time':'17:00:00',
                  'is_available':true
                },
                {
                  'work_id':232,
                  'handyman_id':23,
                  'day_of_week':'Wednesday',
                  'start_time':'08:00:00',
                  'end_time':'17:00:00',
                  'is_available':true
                },
                {
                  'work_id':233,
                  'handyman_id':23,
                  'day_of_week':'Thursday',
                  'start_time':'08:00:00',
                  'end_time':'17:00:00',
                  'is_available':true
                },
                {
                  'work_id':234,
                  'handyman_id':23,
                  'day_of_week':'Friday',
                  'start_time':'08:00:00',
                  'end_time':'17:00:00',
                  'is_available':true
                },
                {
                  'work_id':235,
                  'handyman_id':23,
                  'day_of_week':'Saturday',
                  'start_time':'08:00:00',
                  'end_time':'17:00:00',
                  'is_available':true
                },
                {
                  'work_id':236,
                  'handyman_id':23,
                  'day_of_week':'Sunday',
                  'start_time':'08:00:00',
                  'end_time':'17:00:00',
                  'is_available':true
                }
              ]
            },
            'work_preferences':{
              'type':'object',
              'properties':{
                'work_preference_id':{'type':'integer', 'example':1},
                'same_hours_every_day':{'type':'boolean', 'example':true},
                'same_hours_week_days':{'type':'boolean', 'example':false},
                'emergency_availability':{'type':'boolean', 'example':true}
              }
            },
            'credit_card_details':{
              'type':'object',
              'properties':{
                'credit_card_id':{'type':'integer', 'example':1},
                'name_on_card':{'type':'string', 'example':'Livingston'},
                'card_number':{'type':'string', 'example':'589632147563'},
                'expiry_date':{'type':'string', 'example':'2026-02-24'},
                'billing_zip_code':{'type':'string', 'example':'90001'},
                'security_code':{'type':'string', 'example':'256'},
                'card_type':{'type':'string', 'example':'Visa'}
              }
            },
            'bankDetails':{
              'type':'object',
              'properties':{
                'bankDetail_id':{'type':'integer', 'example':1},
                'account_holder_name':{'type':'string', 'example':'John Doe'},
                'bank_name':{'type':'string', 'example':'Chase Bank'},
                'routing_number':{'type':'string', 'example':'021000021'},
                'account_number':{'type':'string', 'example':'1234567890'},
                'account_type':{'type':'string', 'example':'checking'}
              }
            },
            'certificates':{
              'type':'array',
              'example':[
                {
                  'certificate_id':1,
                  'certification_number':'CERT12345',
                  'certificate_issued_date':'2020-06-15',
                  'certificate_expiry_date':'2025-06-15',
                  'certificate_file_path':'uploads/certificates/23-cert.jpg',
                  'is_verified':true,
                  'comment':null,
                  'certification_type_id':2,
                  'certification_type':'Refrigerant Handling Certification'
                }
              ]
            },
            'insurance':{
              'type':'array',
              'example':[
                {
                  'insurance_id':1,
                  'insurance_provider':'State Farm',
                  'policy_number':'POL12345',
                  'insurance_type_id':1,
                  'liability_proof_path':'uploads/insurance/23-insurance.jpg',
                  'issued_date':'2020-06-15',
                  'expiry_date':'2025-06-15',
                  'is_verified':true,
                  'comment':null
                }
              ]
              
            }

          }
        }
      },
      '500':internalServerResponse,
      '422':validationErrorResponse,
      '400':{
        'description':'Bad Request',
        'schema':{
          'type':'object',
          'properties':{
            'error':{
              'type':'string',
              'example':'handyman not found'
            }
          }
        }
      }
    }
  }
};

module.exports = {getHandymanInfoAPIDocs};
