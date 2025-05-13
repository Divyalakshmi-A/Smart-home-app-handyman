const {internalServerResponse, validationErrorResponse} = require('../../common-responses');
const {HandymanInfoProps} = require('../../schema/handyman-info');
const {HandymanCertificateProps} = require('../../schema/handyman-certificate');
const {ReviewCommentsProps} = require('../../schema/review-comments'); 

/**
 * API documentation for Get All Certificate Details API 
 */
const getAllCertificateDetailsAPIDocs = {
  'get':{
    'tags':['Admin'],
    'summary':'Get handyman info with certificates and reviews.',
    'description':'Get handyman info with associated certificates and review comments using filter, sort, limit, select, status, and search query options.',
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
        'description':'Search handyman by handyman_id, first_name, last_name, or email_id',
        'schema':{
          'type':'string',
          'example':'joe'
        }
      },
      {
        'in':'query',
        'name':'sort',
        'description':'Sort handyman by fields like handyman_id, createdAt, updatedAt',
        'style':'deepObject',
        'explode':true,
        'schema':{
          'type':'array',
          'items':{
            'type':'array',
            'items':{'type':'string'},
            'minItems':2,
            'maxItems':2
          }
        },
        'example':[['handyman_id', 'ASC']]
      },
      {
        'in':'query',
        'name':'top',
        'description':'Limits the number of returned results',
        'schema':{
          'type':'number',
          'example':100
        }
      },
      {
        'in':'query',
        'name':'limit',
        'description':'Pagination offset and limit values',
        'schema':{
          'type':'array',
          'items':{
            'type':'number'
          }
        },
        'example':['0', '20']
      },
      {
        'in':'query',
        'name':'select',
        'description':'Fields to include in response. Excludes password and profile_picture_path.',
        'schema':{
          'type':'array',
          'items':{
            'type':'string'
          }
        },
        'example':['email_id', 'first_name', 'last_name']
      },
      {
        'in':'query',
        'name':'status',
        'description':'Filter by certificate reviewed_status (e.g., Pending, Approved, Rejected, Reviewed)',
        'schema':{
          'type':'array',
          'items':{
            'type':'string',
            'enum':['Pending', 'Approved', 'Rejected', 'Reviewed']
          }
        },
        'example':['Pending']
      }
    ],
    'responses':{
      '200':{
        'description':'Returns handyman data with certificate and review details.',
        'schema':{
          'type':'object',
          'properties':{
            ...HandymanInfoProps,
            'certificates':{
              'type':'array',
              'items':{
                'type':'object',
                'properties':HandymanCertificateProps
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
            'example':'Top value must be a number.|| No handyman found with the given filters. || Limit values must be numbers.|| Invalid field selected || Invalid sort element. || top and limit cannot be used at the same time || Only valid status like Pending, Approved, Rejected, and Reviewed are allowed. '
          }
        }
      }
    },
    '422':validationErrorResponse,
    '500':internalServerResponse
  }
};

module.exports = {getAllCertificateDetailsAPIDocs};
