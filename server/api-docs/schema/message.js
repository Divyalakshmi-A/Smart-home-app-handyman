const {ChatProps} = require('./chat');

/**
 * Message properties schema definition.
 */
const MessageProps = {
  'message_id':{
    'type':'integer',
    'required':true,
    'example':44
  },
  'chat_id':ChatProps['chat_id'],
  'sender_id':{
    'type':'integer',
    'required':true,
    'example':44
  },
  'sender_type':{
    'type':'string',
    'enum':['user', 'handyman'],
    'required':true,
    'example':'user'
  },
  'message':{
    'type':'string',
    'required':true,
    'example':'64ede7f77cab68877fcd35fbb06cda30c569526e080237083289e53a8e85aa0b'
  },
  'read_status':{
    'type':'string',
    'enum':['Unread', 'Read'],
    'required':true,
    'example':'Unread'
  },
  'created_at':{
    'type':'string',
    'format':'date-time',
    'required':true,
    'example':'2025-04-08T10:20:20.286Z'
  },
  'updated_at':{
    'type':'string',
    'format':'date-time',
    'required':true,
    'example':'2025-04-08T10:20:20.286Z'
  }
};

/**
 * Message schema with required properties.
 */
const MessageSchema = {
  'Message':{
    'type':'object',
    'properties':{
      ...MessageProps
    },
    'required':['message_id', 'chat_id', 'sender_id', 'sender_type', 'message', 'read_status', 'created_at', 'updated_at']
  }
};

module.exports = {MessageSchema, MessageProps};