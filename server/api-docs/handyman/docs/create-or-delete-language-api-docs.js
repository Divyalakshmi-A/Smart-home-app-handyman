const {validationErrorResponse, internalServerResponse} = require('../../common-responses');

/**
 * API documentation for adding or removing handyman languages.
 */
const createOrDeleteLanguagesAPIDocs = {
  'post':{
    'tags':['Handyman'],
    'summary':'Add or remove languages for a handyman',
    'description':'Allows adding new languages and removing existing languages for a handyman. At least one language must remain assigned.',
    'consumes':['application/json'],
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
        'in':'body',
        'name':'body',
        'required':true,
        'description':'Payload containing languages to add and remove',
        'schema':{
          'type':'object',
          'required':['languagesToAdd', 'languagesToRemove'],
          'properties':{
            'languagesToAdd':{
              'type':'array',
              'items':{
                'type':'string',
                'pattern':'^[A-Za-z ]{2,40}$',
                'minLength':2,
                'maxLength':40
              },
              'example':['en', 'fr']
            },
            'languagesToRemove':{
              'type':'array',
              'items':{
                'type':'integer'
              },
              'example':[1, 2]
            }
          }
        }
      }
    ],
    'responses':{
      '200':{
        'description':'Languages updated successfully',
        'schema':{
          'type':'object',
          'properties':{
            'message':{
              'type':'string',
              'example':'Languages updated successfully'
            }
          }
        }
      },
      '422':validationErrorResponse,
      '500':internalServerResponse
    }
  }
};

module.exports = {createOrDeleteLanguagesAPIDocs};
