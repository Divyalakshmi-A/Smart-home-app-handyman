const {UserInfoProps} = require('./user-info');

const AddressProps = {
  'address_id':{
    'type':'integer',
    'required':true,
    'example':1
  },
  'saleor_address_id':{
    'type':'string',
    'required':true,
    'example':'VXNlcjozMTE='
  },
  'user_id':UserInfoProps['user_id'],
  'building_address':{
    'type':'string',
    'required':true,
    'example':'123 Main Street'
  },
  'country':{
    'type':'string',
    'required':true,
    'example':'United States'
  },
  'country_area':{
    'type':'string',
    'required':true,
    'example':'California'
  },
  'city':{
    'type':'string',
    'required':true,
    'example':'Los Angeles'
  },
  'postal_code':{
    'type':'string',
    'required':true,
    'example':'90001'
  },
  'land_mark':{
    'type':'string',
    'required':false,
    'example':'Near Central Park'
  },
  'primary_address':{
    'type':'boolean',
    'required':false,
    'example':false
  }
};

const AddressSchema = {
  'Address':{
    'type':'object',
    'properties':{
      ...AddressProps
    }
  }
};

module.exports = {AddressSchema, AddressProps};