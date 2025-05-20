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
  },
  'is_active':{
    'type':'boolean',
    'required':false,
    'example':true
  }
};

const ServiceCategorySchema = {
  'ServiceCategory':{
    'type':'object',
    'properties':{
      ...ServiceCategoryProps
    },
    'required':['category', 'file_path', 'is_active']
  }
};

module.exports = {ServiceCategoryProps, ServiceCategorySchema};