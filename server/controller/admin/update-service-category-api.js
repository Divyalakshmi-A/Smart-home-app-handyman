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
  'title':'Root',
  'type':'object',
  'required':['category_id'],
  'properties':properties,
  'additionalProperties':false   
};

const updateServiceCategoryAPI = async (req, res) => {
  try {
    const {category_id} = req.params;

    ajvMethod.ajvValidation(req.params, paramasJsonSchema);

    const response = await service.updateServiceCategoryAPI(category_id);

    return res.status(200).json({...response});
  } catch (err) {
    if (err?.status) return res.status(err.status).json({'error':err.message});
    else if (err?.message) return res.status(500).json({'error':err.message});
    else return res.status(422).json({'error':err});
  }
};

module.exports = {updateServiceCategoryAPI};