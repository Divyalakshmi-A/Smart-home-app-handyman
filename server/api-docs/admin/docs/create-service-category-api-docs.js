const {internalServerResponse, validationErrorResponse} = require('../../common-responses');

/**
 * Create Service Category API Swagger Documentation
 */
const createServiceCategoryAPIDocs = {
  'post':{
    'tags':['Admin'],
    'summary':'Create Service Category',
    'description':'API to create a new service category with file upload.',
    'produces':['application/json'],
    'consumes':['multipart/form-data'],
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
        'name':'category',
        'in':'formData',
        'required':true,
        'example':'smart home installation setup',
        'type':'string',
        'description':'Name of the service category.'
      },
      {
        'name':'file_path',
        'in':'formData',
        'required':true,
        'type':'file',
        'description':'SVG file to upload.'
      }
    ],
    'responses':{
      '200':{
        'description':'Service category added successfully.',
        'schema':{
          'type':'object',
          'properties':{
            'message':{
              'type':'string',
              'example':'Service category added successfully'
            }
          }
        }
      },
      '400':{
        'description':'Service category already exists.',
        'schema':{
          'type':'object',
          'properties':{
            'error':{
              'type':'string',
              'example':'Service category already exists || Failed to upload file'
            }
          }
        }
      },
      '500':internalServerResponse,
      '422':validationErrorResponse
    }
  }
};

module.exports = {createServiceCategoryAPIDocs};