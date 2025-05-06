const {HandymanServicesProps} = require('./handyman-services');

const HandymanPricingProps = {
  'price_id':{
    'type':'integer',
    'required':true,
    'example':1
  },
  'service_id':HandymanServicesProps['service_id'],
  'base_charge':{
    'type':'number',
    'format':'float',
    'required':true,
    'example':25.99
  },
  'base_charge_type':{
    'type':'string',
    'enum':['Hourly'],
    'required':true,
    'example':'Hourly'
  }
};

const HandymanPricingSchema = {
  'HandymanPricing':{
    'type':'object',
    'properties':{
      ...HandymanPricingProps
    },
    'required':['price_id', 'service_id', 'base_charge', 'base_charge_type']
  }
};

module.exports = {HandymanPricingSchema, HandymanPricingProps};