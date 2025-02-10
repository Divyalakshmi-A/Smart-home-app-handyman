const ServiceCategoryProps = {
  'category_id':{
    'type':'integer',
    'example':1
  },
  'category':{
    'type':'string',
    'required':true,
    'example':'Electrical'
  },
  'file_path':{
    'type':'string',
    'required':false,
    'example':'/uploads/category/electrical.png'
  }
};

const ServiceCategorySchema = {
  'ServiceCategory':{
    'type':'object',
    'properties':{
      ...ServiceCategoryProps
    },
    'required':['category']
  }
};

module.exports = {ServiceCategoryProps, ServiceCategorySchema};