const {HandymanInfoProps} = require('./handyman-info');

const HandymanServiceAreaProps = {
  'service_area_id':{
    'type':'integer',
    'required':true,
    'example':149
  },
  'handyman_id':HandymanInfoProps['handyman_id'],
  'state':{
    'type':'string',
    'required':true,
    'example':'California'
  },
  'city':{
    'type':'string',
    'required':true,
    'example':'San Diego'
  }
};

const HandymanServiceAreaSchema = {
  'HandymanServiceArea':{
    'type':'object',
    'properties':{
      ...HandymanServiceAreaProps
    },
    'required':['service_area_id', 'handyman_id', 'state', 'city']
  }
};

module.exports = {HandymanServiceAreaSchema, HandymanServiceAreaProps};
