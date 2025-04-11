const {internalServerResponse, validationErrorResponse} = require('../../common-responses');
const {NotificationProps} = require('../../schema/notification');

/**
 * Update Notification Status API swagger document
 */
const updateNotificationStatusAPIDocs = {
  'put':{
    'tags':['Handyman'],
    'summary':'Update Notification Status',
    'description':'API to update notification status',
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
          'type':NotificationProps['notification_id'].type,
          'example':NotificationProps['notification_id'].example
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
              'example':'Notification  has been successfully marked as read'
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
              'example':'Notification not found or unauthorized access || This notification has already been marked as read'
            }
          }
        }
      }
    },
    '422':validationErrorResponse,
    '500':internalServerResponse
  }
};

module.exports = {updateNotificationStatusAPIDocs};