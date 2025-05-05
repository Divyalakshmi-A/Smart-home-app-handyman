const {HandymanInfoProps} = require('./handyman-info');

const HandymanWorkPreferenceProps = {
  'work_preference_id':{
    'type':'integer',
    'required':true,
    'example':1
  },
  'handyman_id':HandymanInfoProps['handyman_id'],
  'same_hours_every_day':{
    'type':'boolean',
    'required':false,
    'example':true
  },
  'same_hours_week_days':{
    'type':'boolean',
    'required':false,
    'example':false
  },
  'emergency_availability':{
    'type':'boolean',
    'required':false,
    'example':true
  }
};

const HandymanWorkPreferenceSchema = {
  'HandymanWorkPreference':{
    'type':'object',
    'properties':{
      ...HandymanWorkPreferenceProps
    },
    'required':['work_preference_id', 'handyman_id']
  }
};

module.exports = {HandymanWorkPreferenceSchema, HandymanWorkPreferenceProps};
