const {internalServerResponse, validationErrorResponse} = require('../../common-responses');

/**
 * Logout API swagger document
 */
const logoutAPIDocs = {
  'delete':{
    'tags':['Common'],
    'summary':'Logout handyman',
    'description':'Logs out the handyman by removing their FCM token used for push notifications.',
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
        'description':'Optional FCM token to be removed for push notification logout',
        'schema':{
          'type':'object',
          'properties':{
            'fcm_id':{
              'type':['string', 'null'],
              'minLength':50,            
              'maxLength':4096,          
              'example':'null || eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJoYW5keW1hbl9pZCI6MzcsImVtYWlsX2lkIjoiZGl2eWFsYWtzaG1pMTA5MDFAZ21haWwuY29',
              'description':'Optional Firebase Cloud Messaging (FCM) token for logout. Can be null.'
            }
          },
          'required':['fcm_id']
        }
      }
    ],
    'responses':{
      '200':{
        'description':'Successful logout',
        'schema':{
          'type':'object',
          'properties':{
            'message':{
              'type':'string',
              'example':'You have successfully logged Out'
            }
          }
        }
      },
      '400':{
        'description':'FCM ID mismatch. The provided FCM token does not match the registered device token.',
        'schema':{
          'type':'object',
          'properties':{
            'error':{
              'type':'string',
              'example':'Bad Request'
            }
          }
        }
      },
      '500':internalServerResponse,
      '422':validationErrorResponse
    }
  }
};

module.exports = {
  logoutAPIDocs
};
