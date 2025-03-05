const {internalServerResponse, validationErrorResponse} = require('../../common-responses');

/**
 * Get all languages API swagger document
 */
const getAllLanguagesAPIDocs = {
  'get':{
    'tags':['Handyman'],
    'summary':'Get All Languages',
    'description':'Fetches a list of all available languages.',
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
        'description':'All languages fetched successfully.',
        'content':{
          'application/json':{
            'schema':{
              'type':'object',
              'properties':{
                'languages':{
                  'type':'array',
                  'items':{
                    'type':'object',
                    'properties':{
                      'code':{
                        'type':'string',
                        'example':'en'
                      },
                      'name':{
                        'type':'string',
                        'example':'English'
                      }
                    }
                  }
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
              'example':'Language not found'
            }
          }
        }
      }
    }
  }
};
module.exports = {getAllLanguagesAPIDocs};


