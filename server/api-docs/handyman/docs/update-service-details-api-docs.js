const {internalServerResponse, validationErrorResponse} = require('../../common-responses');

/**
 * Create or Update Handyman Service API Swagger Documentation
 */
const updateServiceDetailsAPIDocs = {
  'put':{
    'tags':['Handyman'],
    'summary':'Create or Update Handyman Services.',
    'description':'Create or Update Handyman service details.',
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
        'in':'body',
        'name':'body',
        'description':'Service details',
        'required':true,
        'schema':{
          'type':'object',
          'properties':{
            'preferredServices':{
              'type':'array',
              'items':{
                'type':'object',
                'properties':{
                  'service_id':{
                    'type':'integer',
                    'example':1,
                    'description':'The ID of the service (null if new)'
                  },
                  'category_id':{
                    'type':'integer',
                    'example':1,
                    'description':'The Category ID for the services'
                  }
                }
              }
            }
          }
        }
      }
    ],
    'responses':{
      '200':{
        'description':'Service details updated successfully.',
        'schema':{
          'type':'object',
          'properties':{
            'message':{
              'type':'string',
              'example':'Service details updated successfully.'
            }
          }
        }
      },  
      '400':{
        'description':'Bad response',
        'schema':{
          'type':'object',
          'properties':{
            'error':{
              'type':'string',
              'example':'Duplicate service exists. (OR) Service Category does not exist. (OR) Service ID does not match the assigned category. (OR) Handyman must have at least one active service.'
            }
          }
        }
      },
      '422':validationErrorResponse,
      '500':internalServerResponse
    }
  }
};

module.exports = {updateServiceDetailsAPIDocs};