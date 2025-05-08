const {HandymanInfoProps} = require('./handyman-info');

const ReviewCommentsProps = {
  'review_id':{
    'type':'integer',
    'required':true,
    'example':8
  },
  'handyman_id':HandymanInfoProps['handyman_id'],
  'comment':{
    'type':'string',
    'required':true,
    'example':'Your Document is not correct change it'
  },
  'type':{
    'type':'string',
    'required':true,
    'example':'Certificate'
  },
  'resubmitted_at':{
    'type':['string', 'null'],
    'format':'date-time',
    'example':null
  },
  'created_at':{
    'type':'string',
    'format':'date-time',
    'required':true,
    'example':'2025-05-07T04:39:13.968Z'
  },
  'updated_at':{
    'type':'string',
    'format':'date-time',
    'required':true,
    'example':'2025-05-07T04:39:13.968Z'
  }
};

const ReviewCommentsSchema = {
  'ReviewComment':{
    'type':'object',
    'properties':{
      ...ReviewCommentsProps
    },
    'required':['review_id', 'comment', 'type', 'created_at', 'updated_at']
  }
};

module.exports = {ReviewCommentsSchema, ReviewCommentsProps};