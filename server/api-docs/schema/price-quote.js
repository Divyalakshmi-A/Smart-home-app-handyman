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
  'address_id':AddressProps['address_id'],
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
    'required':['user_id', 'handyman_id', 'service_id', 'service_name', 'description', 'status', 'address_id', 'createdAt', 'updatedAt']
  }
};

module.exports = {PriceQuoteProps, PriceQuoteSchema};