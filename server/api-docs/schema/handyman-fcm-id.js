const {HandymanInfoProps} = require('./handyman-info');

const HandymanFcmIdProps = {
  'id':{
    'type':'integer',
    'required':true,
    'example':1
  },
  'handyman_id':HandymanInfoProps['handyman_id'],
  'fcm_id':{
    'type':'string',
    'required':true,
    'minLength':50,
    'maxLength':4096,
    'example':'dBmTJwtSQKCI-jjt5LyAyA:APA91bHUYNkws2pVvnC_SQzgkIEK1WcontvOdEz75LJNALMEXy-KdIcBXJDZ8TqeKw1iT3jlsEZiMMiOYP2oykW-'
  }
};

const HandymanFcmIdSchema = {
  'HandymanFcmId':{
    'type':'object',
    'properties':{
      ...HandymanFcmIdProps
    },
    'required':['id', 'handyman_id', 'fcm_id']
  }
};

module.exports = {HandymanFcmIdSchema, HandymanFcmIdProps};
