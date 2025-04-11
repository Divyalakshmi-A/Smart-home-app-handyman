const {HandymanInfoProps} = require('./handyman-info');
const {HandymanServicesProps} = require('./handyman-services');
const {AddressProps}=require('./address');
const {UserInfoProps} = require('./user-info');

const PriceQuoteProps = {
  'quote_id':{
    'type':'integer',
    'required':true,
    'example':1
  },
  'user_id':UserInfoProps['user_id'],
  'handyman_id':HandymanInfoProps['handyman_id'],
  'service_id':HandymanServicesProps['service_id'],
  'service_name':{
    'type':'string',
    'required':true,
    'example':'Plumbing'
  },
  'description':{
    'type':'string',
    'required':true,
    'example':'Installation of new plumbing pipes'
  },
  'status':{
    'type':'string',
    'required':true,
    'enum':['Pending', 'Quoted', 'Accepted', 'Rejected', 'Expired', 'Cancelled'],
    'example':'Quoted'
  },
  'first_namee':AddressProps['first_name'],
  'last_name':AddressProps['last_name'],
  'address_line1':AddressProps['address_line1'],
  'address_line2':AddressProps['address_line2'],
  'address_state':AddressProps['address_state'],
  'address_city':AddressProps['address_city'],
  'country':AddressProps['country'],
  'zip_code':AddressProps['zip_code'],
  'contact_number':AddressProps['contact_number'],
  'land_mark':AddressProps['land_mark'],
  'alternate_contact_number':AddressProps['alternate_contact_number'],
  'createdAt':{
    'type':'string',
    'format':'date-time',
    'required':true,
    'example':'2025-04-03T10:00:00Z'
  },
  'updatedAt':{
    'type':'string',
    'format':'date-time',
    'required':true,
    'example':'2025-04-03T12:00:00Z'
  }
};

const PriceQuoteSchema = {
  'PriceQuote':{
    'type':'object',
    'properties':{
      ...PriceQuoteProps
    },
    'required':['user_id', 'handyman_id', 'service_id', 'service_name', 'description', 'status', 'first_name', 'last_name', 'address_line1', 'address_line2', 'address_state', 'address_city', 'country', 'zip_code', 'contact_number', 'land_mark', 'createdAt', 'updatedAt']
  }
};

module.exports = {PriceQuoteProps, PriceQuoteSchema};