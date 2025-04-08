const {HandymanInfoProps} = require('../../schema/handyman-info');
const {BookingProps} = require('../../schema/booking');
const {UserInfoProps} = require('../../schema/user-info');

const ChatProps = {
  'chat_id':{
    'type':'integer',
    'required':true,
    'example':1
  },
  'handyman_id':HandymanInfoProps['handyman_id'],
  'booking_id':BookingProps['booking_id'],
  'user_id':UserInfoProps['user_id'],
  'created_at':{
    'type':'string',
    'format':'date-time',
    'required':true,
    'example':'2023-01-15T12:00:00Z'
  },
  'updated_at':{
    'type':'string',
    'format':'date-time',
    'required':true,
    'example':'2023-01-15T12:00:00Z'
  }
};
const ChatSchema = {
  'Chat':{
    'type':'object',
    'properties':{
      ...ChatProps
    },
    'required':['chat_id', 'handyman_id', 'booking_id', 'user_id', 'created_at', 'updated_at']
  }
};  
  
module.exports = {ChatSchema, ChatProps};