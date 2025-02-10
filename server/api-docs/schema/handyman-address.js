const {HandymanInfoProps} = require('./handyman-info');

const HandymanAddressProps = {
  'address_id':{
    'type':'integer',
    'required':true,
    'example':1
  },
  'handyman_id':{
    'type':HandymanInfoProps['handyman_id'].type,
    'required':true,
    'example':HandymanInfoProps['handyman_id'].example
  },
  'address_line1':{
    'type':'string',
    'required':true,
    'minLength':5,
    'maxLength':255,
    'example':'123 Main St'
  },
  'address_line2':{
    'type':'string',
    'required':false,
    'minLength':2,
    'maxLength':100,
    'example':'Apt 4B'
  },
  'city':{
    'type':'string',
    'required':true,
    'minLength':2,
    'maxLength':100,
    'example':'New York'
  },
  'state':{
    'type':'string',
    'required':true,
    'minLength':2,
    'maxLength':100,
    'example':'NY'
  },
  'postal_code':{
    'type':'string',
    'required':true,
    'pattern':'^[0-9]{5,6}$',
    'example':'10001'
  },
  'country':{
    'type':'string',
    'required':true,
    'minLength':2,
    'maxLength':100,
    'example':'USA'
  },
  'land_mark':{
    'type':'string',
    'required':false,
    'minLength':0,
    'maxLength':255,
    'example':'Near Central Park'
  }
};

const HandymanAddressSchema = {
  'HandymanAddress':{
    'type':'object',
    'properties':{
      ...HandymanAddressProps
    },
    'required':['address_id', 'handyman_id', 'address_line1', 'city', 'state', 'country', 'postal_code']
  }
};

module.exports = {HandymanAddressSchema, HandymanAddressProps};
