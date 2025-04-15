const {internalServerResponse, validationErrorResponse} = require('../../common-responses');

/**
 * Update Chat status To read APIDocs swagger
 */
const updateChatStatusToReadAPIDocs = {
  'put':{
    'tags':['Handyman'],
    'description':'API to update chat status',
    'summary':'Update chat Status.',
    'produces':['application/json'],
    'consumes':['application/json'],
    'parameters':[
      {
        'name':'Authorization',
        'in':'header',
        'required':true,
        'description':'Bearer token for authorization',
        'schema':{
          'type':'String',
          'example':'Bearer <token>'
        }
      },
      {
        'name':'chat_id',
        'in':'path',
        'description':'Unique ID of the chat',
        'type':'string',
        'required':true
      }
    ],
    'responses':{
      '200':{
        'description':'Success Message',
        'schema':{
          'type':'object',
          'properties':{
            'message':{
              'type':'string',
              'example':'Message marked as read.'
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
              'example':'No unread messages to update.'
            }
          }
        }
      },
      '500':internalServerResponse,
      '422':validationErrorResponse
    }
  }
};

module.exports = {updateChatStatusToReadAPIDocs};