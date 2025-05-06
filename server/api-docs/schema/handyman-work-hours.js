const {HandymanInfoProps} = require('./handyman-info');

const HandymanWorkHoursProps = {
  'work_id':{
    'type':'integer',
    'required':true,
    'example':240
  },
  'handyman_id':HandymanInfoProps['handyman_id'],
  'day_of_week':{
    'type':'string',
    'enum':['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    'required':true,
    'example':'Monday'
  },
  'start_time':{
    'type':'string',
    'format':'time',
    'required':true,
    'example':'09:00:00'
  },
  'end_time':{
    'type':'string',
    'format':'time',
    'required':true,
    'example':'18:00:00'
  },
  'is_available':{
    'type':'boolean',
    'required':true,
    'example':true
  }
};

const HandymanWorkHoursSchema = {
  'HandymanWorkHours':{
    'type':'object',
    'properties':{
      ...HandymanWorkHoursProps
    },
    'required':['work_id', 'handyman_id', 'day_of_week', 'start_time', 'end_time', 'is_available']
  }
};

module.exports = {HandymanWorkHoursSchema, HandymanWorkHoursProps};