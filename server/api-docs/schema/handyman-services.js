const {HandymanInfoProps} = require('./handyman-info');
const {ServiceCategoryProps} = require('./service-category');

const HandymanServicesProps = {
  'service_id':{
    'type':'integer',
    'required':true,
    'example':1
  },
  'handyman_id':HandymanInfoProps['handyman_id'],
  'category_id':ServiceCategoryProps['category_id']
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
