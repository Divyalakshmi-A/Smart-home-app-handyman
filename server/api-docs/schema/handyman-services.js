const {HandymanInfoProps} = require('./handyman-info');
const {ServiceCategoryProps} = require('./service-categories');

const HandymanServicesProps = {
  'service_id':{
    'type':'integer',
    'required':true,
    'example':1
  },
  'handyman_id':{
    'type':HandymanInfoProps['handyman_id'].type,
    'required':HandymanInfoProps['handyman_id'].required,
    'example':HandymanInfoProps['handyman_id'].example
  },
  'category_id':{
    'type':ServiceCategoryProps['category_id'].type,
    'required':ServiceCategoryProps['category_id'].required,
    'example':ServiceCategoryProps['category_id'].example
  }
};

const HandymanServicesSchema = {
  'HandymanServices':{
    'type':'object',
    'properties':{
      ...HandymanServicesProps
    },
    'required':['service_id', 'handyman_id', 'category_id']
  }
};

module.exports = {HandymanServicesSchema, HandymanServicesProps};
