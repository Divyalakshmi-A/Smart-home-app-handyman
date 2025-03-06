const ajv = require('../../services/common/ajv-validation');
const handyman = require('../../services/handyman/delete-license-details');

// Validation Schema
const properties = {
  'license_id':{
    '$id':'#root/license_id',
    'title':'License_id',
    'type':'string',
    'examples':[3],
    'pattern':'^[0-9]+$'
  }
};
const paramsJsonSchema = {
  'title':'Root', 
  'type':'object',
  'required':['license_id'],
  'properties':properties,
  'additionalProperties':false
};

/**
 * Delete the license details
 * @param {Request} req - The request object.
 * @param {Response} res - The response object.
 * @returns {Response <JSON>} - JSON response with the result or error message.
 */
const deleteLicenseDetailsAPI = async (req, res) => {
  try {

    // Get license id from the params
    const {license_id} = req.params;

    // Validate request parameters against JSON schema 
    ajv.ajvValidation(req.params, paramsJsonSchema);

    // Passing the license id and handyman id for deleting the license
    const response = await handyman.deleteLicenseDetails(license_id, req?.handyman?.handyman_id);
    return res.status(200).json({...response});
  } catch (error) {
    if (error?.status) return res.status(error.status).json({'error':error.message});
    else if (error?.message) return res.status(500).json({'error':error.message});
    else return res.status(422).json({'error':error});
  }
};

module.exports = {deleteLicenseDetailsAPI};
