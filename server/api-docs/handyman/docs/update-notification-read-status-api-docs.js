const {internalServerResponse, validationErrorResponse} = require('../../common-responses');

/**
 * Update Notification Read Status API swagger document
 */
const updateNotificationReadStatusAPIDocs = {
  'put':{
    'tags':['Handyman'],
    'summary':'Update Notification Read Status',
    'description':'API to update notification read status',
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
        'in':'path',
        'name':'notification_id',
        'required':true,
        'description':'Notification ID',
        'schema':{
          'type':'number',
          'example':1
        }
      }
    ],
    'responses':{
      '200':{
        'description':'Successful Response',
        'schema':{
          'type':'object',
          'properties':{
            'message':{
              'type':'string',
              'example':'Notification marked as Read successfully'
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
              'example':'Notification not found or unauthorized access || Notification is already marked as Read'
            }
          }
        }
      }
    },
    '422':validationErrorResponse,
    '500':internalServerResponse
  }
};
module.exports = {updateNotificationReadStatusAPIDocs};