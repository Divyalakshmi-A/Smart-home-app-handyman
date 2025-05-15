const {internalServerResponse, validationErrorResponse} = require('../../common-responses');
const {HandymanInfoProps} = require('../../schema/handyman-info');
const {AddressProps} = require('../../schema/address');
const {HandymanLanguageProps} = require('../../schema/handyman-language-proficiency');
const {HandymanIdentityProps} = require('../../schema/handyman-identity-details');
const {HandymanServicesProps} = require('../../schema/handyman-services');
const {HandymanCertificateProps} = require('../../schema/handyman-certificate');
const {HandymanInsuranceProps} = require('../../schema/handyman-insurance');
const {HandymanPortfolioProps} = require('../../schema/handyman-portfolio');
const {HandymanPortfolioMediaProps} = require('../../schema/handyman-portfolio-media');
const {CreditCardDetailsProps} = require('../../schema/credit-card');
const {HandymanServiceAreaProps} = require('../../schema/handyman-service-area');
const {HandymanWorkHoursPropss} = require('../../schema/handyman-work-hours');
const {HandymanWorkPreferenceProps} = require('../../schema/handyman-work-preference');
const {HandymanPricingProps} = require('../../schema/handyman-pricing');
const {HandymanLicenseProps} = require('../../schema/handyman-license');

/**
 * API documentation for get specific handyman Details
 */
const getSpecificHandymanDetailsAPIDocs = {
  'get':{
    'tags':['Admin'],
    'summary':'Get Specific Handyman Details',
    'description':'API to fetch detailed information of a specific handyman.',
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
        'description':'ID of the handyman to fetch',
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
                'personalInfo':{
                  'type':'object',
                  'properties':HandymanInfoProps
                },
                'address':{
                  'type':'array',
                  'items':{
                    'type':'object',
                    'properties':AddressProps
                  }
                },
                'language_Proficiency':{
                  'type':'array',
                  'items':{
                    'type':'object',
                    'properties':HandymanLanguageProps
                  }
                },
                'identity_Details':{
                  'type':'array',
                  'items':{
                    'type':'object',
                    'properties':{
                      ...HandymanIdentityProps,
                      'identity_type':{
                        'type':'object',
                        'properties':{
                          'identity_type':{'type':'string', 'example':'passport'}
                        }
                      }
                    }
                  }
                },                
                'service_Details':{
                  'type':'array',
                  'items':{
                    'type':'object',
                    'properties':HandymanServicesProps
                  }
                },
                'service_Area':{
                  'type':'array',
                  'items':{
                    'type':'object',
                    'properties':HandymanServiceAreaProps
                  }
                },
                'review_History':{
                  'type':'array',
                  'items':{
                    'type':'object',
                    'properties':{
                      'review_id':{'type':'integer', 'example':1},
                      'comment':{'type':'string', 'example':'Name mismatched'},
                      'type':{'type':'string', 'example':'Profile'}
                    }
                  }
                },
                'work_Hours':{
                  'type':'array',
                  'items':{
                    'type':'object',
                    'properties':HandymanWorkHoursPropss
                  }
                },
                'certificate_Details':{
                  'type':'array',
                  'items':{
                    'type':'object',
                    'properties':HandymanCertificateProps
                  }
                },
                'portfolio':{
                  'type':'array',
                  'items':{
                    'type':'object',
                    'properties':{
                      ...HandymanPortfolioProps,
                      'portfolioMedia':{
                        'type':'array',
                        'items':{
                          'type':'object',
                          'properties':HandymanPortfolioMediaProps
                        }
                      }
                    }
                  }
                },
                'insurance_Details':{
                  'type':'array',
                  'items':{
                    'type':'object',
                    'properties':HandymanInsuranceProps
                  }
                },
                'pricing':{
                  'type':'array',
                  'items':{
                    'type':'object',
                    'properties':HandymanPricingProps
                  }
                },
                'work_Preference':{
                  'type':'object',
                  'properties':HandymanWorkPreferenceProps
                },
                'license_Details':{
                  'type':'array',
                  'items':{
                    'type':'object',
                    'properties':HandymanLicenseProps
                  }
                },
                'credit_Card_Details':{
                  'type':'object',
                  'properties':{
                    'creditCardDetails':{
                      'type':'object',
                      'properties':CreditCardDetailsProps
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
            'error':{'type':'string', 'example':'Invalid handyman ID'}
          }
        }
      },
      '404':{
        'description':'Handyman Not Found',
        'schema':{
          'type':'object',
          'properties':{
            'message':{'type':'string', 'example':'Handyman not found'}
          }
        }
      },
      '422':validationErrorResponse,
      '500':internalServerResponse
    }
  }
};

module.exports = {getSpecificHandymanDetailsAPIDocs};
