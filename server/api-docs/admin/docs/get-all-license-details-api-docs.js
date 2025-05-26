const {internalServerResponse, validationErrorResponse} = require('../../common-responses');
const {HandymanInfoProps} = require('../../schema/handyman-info');
const {HandymanLicenseProps} = require('../../schema/handyman-license');
const {LicenseTypeProps} = require('../../schema/handyman-license-type');
const {ReviewCommentsProps} = require('../../schema/review-comments'); 

/**
 * API documentation for Get All License Details API
 */
const getAllLicenseDetailsAPIDocs = {
  'get':{
    'tags':['Admin'],
    'summary':'Get handyman info with license and reviews.',
    'description':'Fetches handyman license details with various query options like search, sort, and status.',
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
        'name':'search',
        'in':'query',
        'description':'search by handyman fields (email_id, first_name, last_name, business_name)',
        'schema':{
          'type':'string',
          'example':'divya'
        }
      },
      {
        'name':'sort',
        'in':'query',
        'description':'Sort the results by handyman_id, license_id, createdAt and updatedAt',
        'schema':{
          'type':'string',
          'example':'[["license_id","ASC"]]'
        }
      },
      {
        'name':'status',
        'in':'query',
        'description':'filter licenses by reviewed status (Pending, Approved, Rejected)',
        'schema':{
          'type':'string',
          'enum':['Pending', 'Approved', 'Reviewed', 'Rejected'],
          'example':'Approved'
        }
      }
    ],
    'responses':{
      '200':{
        'description':'Returns handyman data with license and review details.',
        'schema':{
          'type':'object',
          'properties':{
            ...HandymanInfoProps,
            'licenses':{
              'type':'array',
              'items':{
                'type':'object',
                'properties':HandymanLicenseProps
              }
            },
            'licenseType':LicenseTypeProps.license_type,
            'reviewComments':{
              'type':'array',
              'items':{
                'type':'object',
                'properties':ReviewCommentsProps
              }
            }
          }
        }
      }
    },
    '400':{
      'description':'Invalid query parameters',
      'schema':{
        'type':'object',
        'properties':{
          'error':{
            'type':'string',
            'example':'Failed to retrieve license details: Invalid query parameters || Invalid sort field.'
          }
        }
      }
    },
    '422':validationErrorResponse,
    '500':internalServerResponse
  }
};

module.exports = {getAllLicenseDetailsAPIDocs};
