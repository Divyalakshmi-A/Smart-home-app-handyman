const {internalServerResponse, validationErrorResponse} = require('../../common-responses');
const {HandymanInfoProps} = require('../../schema/handyman-info');
const {HandymanLicenseProps} = require('../../schema/handyman-license');
const {ReviewCommentsProps} = require('../../schema/review-comments'); 
/**
 * API documentation for Get All License Details API
 */
const getAllLicenseDetailsAPIDocs = {
  'get':{
    'tags':['Admin'],
    'summary':'Get handyman info with license and reviews.',
    'description':'Fetches handyman license details with various query options like filter, select, sort, top, limit, and status.',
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
        'in':'query',
        'description':'Filter by handyman ID',
        'schema':{
          'type':'string',
          'example':'15'
        }
      },
      {
        'name':'filter',
        'in':'query',
        'description':'Filter by handyman fields (email_id, first_name, last_name, business_name)',
        'schema':{
          'type':'string',
          'example':'divya'
        }
      },
      {
        'name':'select',
        'in':'query',
        'description':'Select specific handyman fields',
        'schema':{
          'type':'string',
          'example':'["email_id","first_name","last_name","business_name"]'
        }
      },
      {
        'name':'limit',
        'in':'query',
        'description':'Pagination limit and offset in array format',
        'schema':{
          'type':'string',
          'example':'["0","20"]'
        }
      },
      {
        'name':'sort',
        'in':'query',
        'description':'Sort the results by field and direction',
        'schema':{
          'type':'string',
          'example':'[["license_id","ASC"]]'
        }
      },
      {
        'name':'status',
        'in':'query',
        'description':'Filter licenses by reviewed status (Pending, Approved, Rejected)',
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
            'example':'Invalid status. || Limit values must be numbers. || Invalid sort field.'
          }
        }
      }
    },
    '422':validationErrorResponse,
    '500':internalServerResponse
  }
};

module.exports = {getAllLicenseDetailsAPIDocs};
