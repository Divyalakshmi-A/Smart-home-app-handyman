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
      },
      {
        'name':'handyman_id',
        'in':'query',
        'required':true,
        'description':'The ID of the handyman to fetch information for.',
        'schema':{
          'type':'string',
          'example':5
        }
      }
    ],
    'responses':{
      '200':{
        'description':'Successful Response',
        'schema':{
          'type':'object',
          'properties':{
            'handyman_id':{
              'type':'integer',
              'example':5,
              'description':'The ID of the handyman'
            },
            'name':{
              'type':'string',
              'example':'Michael Smith',
              'description':'The name of the handyman'
            },
            'email':{
              'type':'string',
              'example':'michael.smith@example.com',
              'description':'The email of the handyman'
            },
            'contact_number':{
              'type':'string',
              'example':'9876543210',
              'description':'The contact number of the handyman'
            },
            'services_offered':{
              'type':'array',
              'items':{
                'type':'string',
                'example':'Plumbing'
              },
              'description':'List of services offered by the handyman'
            },
            'experience':{
              'type':'string',
              'example':'5 years',
              'description':'The experience of the handyman'
            },
            'availability_status':{
              'type':'string',
              'example':'Available',
              'description':'Current availability status of the handyman'
            },
            'ratings':{
              'type':'number',
              'example':4.8,
              'description':'Average ratings of the handyman'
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
