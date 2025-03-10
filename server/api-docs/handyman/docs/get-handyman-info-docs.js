const {internalServerResponse, validationErrorResponse} = require('../../common-responses');
const {HandymanAddressProps} = require('../../schema/handyman-address');
const {HandymanIdentityProps} = require('../../schema/handyman-identity');
const {HandymanInfoProps} = require('../../schema/handyman-info');
const {HandymanServicesProps} = require('../../schema/handyman-services');
const {IdentityTypeProps} = require('../../schema/identity-type');
const {ServiceCategoryProps} = require('../../schema/service-categories');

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
                'handyman_id':HandymanInfoProps.handyman_id,
                'first_name':HandymanInfoProps.first_name,
                'last_name':HandymanInfoProps.last_name,
                'email_id':HandymanInfoProps.email_id,
                'comment':HandymanInfoProps.comment,
                'contact_number':HandymanInfoProps.contact_number,
                'alternate_contact_number':HandymanInfoProps.alternate_contact_number,
                'profile_picture_path':HandymanInfoProps.profile_picture_path,
                'years_of_experience':HandymanInfoProps.year_of_experience,
                'about_me':{'type':'string', 'example':'Experienced handyman specializing in repairs, maintenance, and smart home device installations, delivering reliable and efficient service for homes and businesses.'},
                'status':{'type':'string', 'example':'Approved'},
                'business_name':{'type':'string', 'example':'null'},
                'business_type':{'type':'string', 'example':'null'},
                'referral_code':{'type':'string', 'example':'null'},
                'type':{'type':'string', 'example':'Individual'}             
              }
            },
            'addressDetails':{
              'type':'object',
              'properties':{
                'address_id':HandymanAddressProps.address_id,
                'address_line1':HandymanAddressProps.address_line1, 
                'address_line2':HandymanAddressProps.address_line2, 
                'state':HandymanAddressProps.state, 
                'city':HandymanAddressProps.city,
                'postal_code':HandymanAddressProps.postal_code,
                'country':HandymanAddressProps.country, 
                'land_mark':HandymanAddressProps.land_mark
              }
            },
            'identityDetails':{
              'type':'object',
              'properties':{
                'identity_id':{'type':'integer', 'example':7},
                'identity_number':HandymanIdentityProps.identity_number,
                'issued_date':HandymanIdentityProps.issued_date,
                'expiry_date':HandymanIdentityProps.expiry_date,
                'file_path':HandymanIdentityProps.file_path,
                'identity_type_id':HandymanIdentityProps.identity_type_id,
                'identity_type':IdentityTypeProps.identity_type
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
                  'service_id':HandymanServicesProps.service_id,
                  'is_active':{'type':'boolean', 'example':true},
                  'category_id':HandymanServicesProps.category_id,
                  'category':ServiceCategoryProps.category,
                  'file_path':ServiceCategoryProps.file_path,
                  'price_id':{'type':'integer', 'example':null},
                  'base_charge':{'type':'number', 'example':null},
                  'base_charge_type':{'type':'string', 'example':null}
                }
              }
            },
            'service_areas':{
              'type':'array',
              'items':{
                'type':'object',
                'properties':{
                  'service_area_id':{'type':'integer', 'example':1},
                  'city':{'type':'string', 'example':'Los Angeles'},
                  'state':{'type':'string', 'example':'California'}
                }
              }
            },
            'language_proficiencies':{
              'type':'array',
              'items':{
                'type':'object',
                'properties':{
                  'handyman_language_id':{'type':'integer', 'example':1},
                  'language_code':{'type':'string', 'example':'en'},
                  'language_name':{'type':'string', 'example':'English'}
                }
              }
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
              'items':{
                'type':'object',
                'properties':{
                  'work_id':{'type':'integer', 'example':230},
                  'handyman_id':{'type':'integer', 'example':23},
                  'day_of_week':{'type':'string', 'example':'Monday'},
                  'start_time':{'type':'string', 'example':'08:00:00'},
                  'end_time':{'type':'string', 'example':'17:00:00'},
                  'is_available':{'type':'boolean', 'example':true}
                } 
              }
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
              'items':{
                'type':'object',
                'properties':{
                  'certificate_id':{'type':'integer', 'example':1},
                  'certification_number':{'type':'string', 'example':'CERT12345'},
                  'certificate_issued_date':{'type':'string', 'example':'2020-06-15'},
                  'certificate_expiry_date':{'type':'string', 'example':'2025-06-15'},
                  'certificate_file_path':{'type':'string', 'example':'uploads/certificates/23-cert.jpg'},
                  'is_verified':{'type':'boolean', 'example':true},
                  'comment':{'type':'string', 'example':'null'},
                  'certification_type_id':{'type':'integer', 'example':2},
                  'certification_type':{'type':'string', 'example':'Refrigerant Handling Certification'}
                }
              }
            },
            'insurance':{
              'type':'array',
              'items':{
                'type':'object',
                'properties':{
                  'insurance_id':{'type':'integer', 'example':1},
                  'insurance_provider':{'type':'string', 'example':'State Farm'},
                  'policy_number':{'type':'string', 'example':'POL12345'},
                  'insurance_type_id':{'type':'integer', 'example':1},
                  'liability_proof_path':{'type':'string', 'example':'uploads/insurance/23-insurance.jpg'},
                  'issued_date':{'type':'string', 'example':'2020-06-15'},
                  'expiry_date':{'type':'string', 'example':'2025-06-15'},
                  'is_verified':{'type':'boolean', 'example':true},
                  'comment':{'type':'string', 'example':'null'}
                }  
              }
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
              'example':'Handyman not found'
            }
          }
        }
      }
    }
  }
};

module.exports = {getHandymanInfoAPIDocs};
