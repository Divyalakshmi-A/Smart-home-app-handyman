const ServiceCategoryProps = {
  'category_id':{
    'type':'integer',
    'required':true,
    'example':1
  },
  'category':{
    'type':'string',
    'required':true,
    'example':'Plumbing'
  },
  'file_path':{
    'type':'string',
    'required':true,
    'example':'/uploads/categories/plumbing.jpg'
  }
};

const ServiceCategorySchema = {
  'ServiceCategory':{
    'type':'object',
    'properties':{
      ...ServiceCategoryProps
    },
    'required':['category_id', 'category', 'file_path']
  }
};

module.exports = {ServiceCategorySchema, ServiceCategoryProps};
