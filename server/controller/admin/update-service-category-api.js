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

/**
 * Updates the status of a service category to either active or inactive.
 * @param {Request} req - request object
 * @param {Response} res - response object
 * @returns {Response<JSON>} - JSON response with status
 */

const updateServiceCategoryAPI = async (req, res) => {
  try {
    // Extracting category_id from the request parameters
    const {category_id} = req.params;
    
    // Validate request parameters against JSON schema
    ajvMethod.ajvValidation(req.params, paramasJsonSchema);

    // Call the function to update the category status
    const response = await service.updateServiceCategory(category_id);

    return res.status(200).json({...response});
  } catch (err) {
    if (err?.status) return res.status(err.status).json({'error':err.message});
    else if (err?.message) return res.status(500).json({'error':err.message});
    else return res.status(422).json({'error':err});
  }
};

module.exports = {updateServiceCategoryAPI};