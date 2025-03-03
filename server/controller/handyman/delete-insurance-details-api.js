const ajv = require('../../services/common/ajv-validation');
const handyman = require('../../services/handyman/delete-insurance-details');

// Validation Schema
const properties = {
  'insurance_id':{
    '$id':'#root/insurance_id',
    'title':'insurance_id',
    'type':'string',
    'examples':[3],
    'pattern':'^[0-9]+$'
  }
};
const paramsJsonSchema = {
  'title':'Root', 
  'type':'object',
  'required':['insurance_id'],
  'properties':properties,
  'additionalProperties':false
};

/**
 * Delete the insurance details of the handyman.
 * @param {Request} req - The request object.
 * @param {Response} res - The response object.
 * @returns {Response <JSON>} - The response object.
 */
const deleteInsuranceDetailsAPI = async (req, res) => {
  try {
    // Ajv validation to prevent XSS attack and spam
    const {insurance_id} = req.params;

    // Sending data to ajv Validation   
    ajv.ajvValidation(req.params, paramsJsonSchema);
    // Delete insurance details function call
    const response = await handyman.deleteInsuranceDetails(insurance_id, req?.handyman?.handyman_id);
    return res.status(200).json({...response});
  } catch (error) {
    if (error?.status) return res.status(error.status).json({'error':error.message});
    else if (error?.message) return res.status(500).json({'error':error.message});
    else return res.status(422).json({'error':error});
  }
};

module.exports = {deleteInsuranceDetailsAPI};