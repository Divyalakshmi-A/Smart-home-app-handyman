const service = require('../../services/admin/update-service-category');
const ajvMethod = require('../../services/common/ajv-validation');

const properties = {
  'category_id':{
    'title':'Category ID',
    'type':'string',
    'examples':['1'],
    'pattern':'^[0-9]+$'
  }
};

const paramasJsonSchema = {
    
}