const {internalServerResponse} = require('../../common-responses');
const {BookingProps} = require('../../schema/booking');
const {PriceQuoteProps} = require('../../schema/price-quote');
const {NotificationProps} = require('../../schema/notification');
const {ChatProps} = require('../../schema/chat');


/**
 * Get All Notification API Documentation
 */
const getAllNotificationsAPIDocs = {
  'get':{
    'tags':['Handyman'],
    'summary':'Get all notifications',
    'description':' Get all notifications for a specific handyman',
    'produces':['application/json'],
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
      }
    ],
    'responses':{
      '200':{
        'description':'Successful Response',
        'schema':{
          'type':'object',
          'properties':{
            'notifications':{
              'type':'array',
              'items':{
                'type':'object',
                'properties':{ 
                  'notification_id':NotificationProps['notification_id'],
                  'booking_id':BookingProps['booking_id'],
                  'quote_id':PriceQuoteProps['quote_id'],
                  'recipient_id':NotificationProps['recipient_id'],
                  'recipient_type':NotificationProps['recipient_type'],
                  'chat_id':ChatProps['chat_id'],
                  'title':NotificationProps['title'],
                  'message':NotificationProps['message'],
                  'read_status':NotificationProps['read_status'],
                  'created_at':NotificationProps['createdAt'],
                  'updated_at':NotificationProps['updatedAt']
                }
              }
            }
          }
        }
      },
      '500':internalServerResponse
    }
  }
};

module.exports = {getAllNotificationsAPIDocs};