const {internalServerResponse, validationErrorResponse} = require('../../common-responses');

/**
 * Swagger Documentation for Update Service Category API
 */
const updateServiceCategoryAPIDocs = {
  'patch':{
    'tags':['Admin'],
    'summary':'Update Service Category Status',
    'description':'Allows the admin to update the status of a service category to either active or inactive.',
    'produces':['application/json'],
    'consumes':['application/json'],
    'parameters':[
      {
        'name':'Authorization',
        'in':'header',
        'required':true,
        'description':'Bearer token for admin authorization',
        'schema':{
          'type':'string',
          'example':'Bearer <token>'
        }
      },
      {
        'name':'category_id',
        'in':'path',
        'required':true,
        'description':'ID of the service category to update',
        'schema':{
          'type':'string',
          'example':'1'
        }
      }
    ],
    'responses':{
      '200':{
        'description':'Service category status updated successfully',
        'schema':{
          'type':'object',
          'properties':{
            'message':{
              'type':'string',
              'example':'Smart Home Device Installation & setup service is now active'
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
              'example':'Service category not found'
            }
          }
        }
      },
      '422':validationErrorResponse,
      '500':internalServerResponse
    }
  }
};

module.exports = {updateServiceCategoryAPIDocs};