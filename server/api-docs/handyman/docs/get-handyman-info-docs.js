const {internalServerResponse, validationErrorResponse} = require('../../common-responses');
const {HandymanAddressProps} = require('../../schema/handyman-address');
const {HandymanIdentityProps} = require('../../schema/handyman-identity-details');
const {HandymanInfoProps} = require('../../schema/handyman-info');
const {HandymanServicesProps} = require('../../schema/handyman-services');
const {IdentityTypeProps} = require('../../schema/identity-type');
const {ServiceCategoryProps} = require('../../schema/service-category');
const {HandymanPortfolioProps} = require('../../schema/handyman-portfolio');
const {HandymanInsuranceProps} = require('../../schema/handyman-insurance');
const {InsuranceTypeProps} = require('../../schema/insurance-type');
const {HandymanPortfolioMediaProps} = require('../../schema/handyman-portfolio-media');
const {ReviewCommentsProps} = require('../../schema/review-comments');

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
                'rejection_comment':HandymanInfoProps.rejection_comment,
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
                'land_mark':HandymanAddressProps.land_mark,
                'state_code':{'type':'string', 'example':'CA'}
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
                  'reviewed_status':{'type':'string', 'example':'Pending', 'enum':['Pending', 'Approved', 'Rejected', 'Reviewed']},
                  'rejection_comment':{'type':'string', 'example':'Please provide a valid documents'},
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
                  'state':{'type':'string', 'example':'California'},
                  'state_code':{'type':'string', 'example':'CA'}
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
            'review_comments':{
              'type':'array',
              'items':{
                'type':'object',
                'properties':{
                  'review_id':ReviewCommentsProps.review_id,
                  'comment':ReviewCommentsProps.comment,
                  'type':ReviewCommentsProps.type,
                  'resubmitted_at':ReviewCommentsProps.resubmitted_at,
                  'created_at':ReviewCommentsProps.created_at,
                  'updated_at':ReviewCommentsProps.updated_at
                }
              }
            },
            'portfolio':{
              'type':'array',
              'items':{
                'type':'object',
                'properties':{
                  'portfolio_id':HandymanPortfolioProps.portfolio_id,
                  'title':HandymanPortfolioProps.title,
                  'description':HandymanPortfolioProps.description,
                  'media':{
                    'type':'array',
                    'items':{
                      'type':'object',
                      'properties':{
                        'portfolio_media_id':HandymanPortfolioMediaProps.portfolio_media_id,
                        'file_path':HandymanPortfolioMediaProps.file_path
                      }
                    }
                  }
                }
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
            'credit_card_details':{
              'type':'object',
              'properties':{
                'is_available':{'type':'boolean', 'example':'true'},
                'stripe_onboarding_status':{'type':'string', 'example':'Pending', 'enum':['Enabled', 'Complete', 'Pending', 'Restricted', 'Restricted soon', 'Rejected']}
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
                  'reviewed_status':{'type':'string', 'example':'Pending', 'enum':['Pending', 'Approved', 'Rejected', 'Reviewed']},
                  'rejection_comment':{'type':'string', 'example':'Please provide a valid documents'},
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
                  'insurance_id':HandymanInsuranceProps.insurance_id,
                  'insurance_provider':HandymanInsuranceProps.insurance_provider,
                  'policy_number':HandymanInsuranceProps.policy_number,
                  'insurance_type_id':InsuranceTypeProps.insurance_type_id,
                  'insurance_type':InsuranceTypeProps.insurance_type,
                  'liability_proof_path':HandymanInsuranceProps.liability_proof_path,
                  'issued_date':HandymanInsuranceProps.issued_date,
                  'expiry_date':HandymanInsuranceProps.expiry_date,
                  'is_verified':HandymanInsuranceProps.is_verified,
                  'comment':HandymanInsuranceProps.comment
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
