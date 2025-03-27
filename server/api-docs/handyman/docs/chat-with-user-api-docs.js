const {internalServerResponse, validationErrorResponse} = require('../../common-responses');

const chatWithUserAPIDocs = {
  'post':{
    'tags':['Handyman'],
    'summary':'Send a message to a user',
    'description':'API for handymen to send messages to users via chat.',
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
        'required':true,
        'description':'Chat message payload',
        'schema':{
          'type':'object',
          'required':['chat_id', 'message'],
          'properties':{
            'chat_id':{
              'type':'number',
              'description':'Unique Chat ID',
              'example':1
            },
            'message':{
              'type':'string',
              'description':'Message to be sent',
              'example':'Hello'
            }
          }
        }
      }
    ],
    'responses':{
      '200':{
        'description':'Message sent successfully',
        'schema':{
          'type':'object',
          'properties':{
            'message':{
              'type':'string',
              'example':'Message sent successfully'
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
              'example':'Chat is not enable'
            }
          }
        }
      },
      '422':validationErrorResponse,
      '500':internalServerResponse
    }
  }
};

module.exports = {chatWithUserAPIDocs};
