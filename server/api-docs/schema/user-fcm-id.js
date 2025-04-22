const {UserInfoProps} = require('./user-info');

const UserFcmIdProps = {
  'id':{
    'type':'integer',
    'required':true,
    'example':1
  },
  'user_id':UserInfoProps['user_id'],
  'fcm_id':{
    'type':'string',
    'required':true,
    'minLength':50,
    'maxLength':4096,
    'example':'eP3rU5qxTOs:APA91bFzV9q9G9ms1P-yxwD5Z3RyKzUd3cRQZ8CLhJ67rjUIUBo7b2rY'
  }
};

const UserFcmIdSchema = {
  'UserFcmId':{
    'type':'object',
    'properties':{
      ...UserFcmIdProps
    },
    'required':['id', 'user_id', 'fcm_id']
  }
};

module.exports = {UserFcmIdSchema, UserFcmIdProps};
