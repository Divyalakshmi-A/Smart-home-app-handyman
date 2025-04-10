const {BookingProps} = require('../schema/booking');
const {PriceQuoteProps} = require('../schema/price-quote');

const NotificationProps = {
  'notification_id':{'type':'integer', 'example':1},
  'booking_id':BookingProps['booking_id'],
  'quote_id':PriceQuoteProps['quote_id'],
  'recipient_id':{'type':'integer', 'example':48, 'description':'Can be a User ID or Handyman ID'},
  'recipient_type':{
    'type':'string',
    'enum':['User', 'Handyman'],
    'example':'Handyman',
    'description':'Type of recipient'
  },
  'title':{'type':'string', 'example':'Service Request'},
  'message':{
    'type':'string',
    'example':'Divya A is requesting for Smart Home Device Installation & setup'
  },
  'read_status':{
    'type':'string',
    'enum':['Read', 'Unread'],
    'example':'Unread'
  },
  'createdAt':{'type':'string', 'format':'date-time', 'example':'2025-04-05T12:30:00Z'},
  'updatedAt':{'type':'string', 'format':'date-time', 'example':'2025-04-06T15:45:00Z'}
};
  
const NotificationSchema = {
  'Notification':{
    'type':'object',
    'properties':{
      ...NotificationProps
    },
    'required':[
      'recipient_id',
      'recipient_type',
      'title',
      'message',
      'read_status',
      'createdAt',
      'updatedAt'
    ]
  }
};
  
module.exports = {
  NotificationProps,
  NotificationSchema
};
  