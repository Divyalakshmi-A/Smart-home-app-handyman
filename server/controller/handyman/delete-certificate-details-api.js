const ajv = require('../../services/common/ajv-validation');
const common = require('../../services/handyman/delete-certificate');

const properties = {
  'certificate_id':{
    '$id':'#root/certificate_id', 
    'title':'certificate_id', 
    'type':'string',
    'examples':['1'],
    'pattern':'^[0-9]+$'
  }
};
const paramJSONSchema = {
  'title':'Root',
  'type':'object',
  'required':['certificate_id'],
  'properties':properties,
  'additionalProperties':false
};

/**
 * Delete Certificate API
 * This endpoint deletes a specific Certificate based on the provided request certificate ID.
 * @param {Request} req - The request object containing Certificate ID and other relevant data.
 * @param {Response} res - The response object used to send back the result.
 * @returns {JSON} - A JSON response with a success or failure message.
 */
const deleteCertificateAPI = async (req, res) => {
  try {
    const {certificate_id} = req.params;
    const handyman_id = req.handyman?.handyman_id;
    
    // Sending data to AJV validation
    ajv.ajvValidation(req.params, paramJSONSchema);

    // This function handles both database record deletion and associated file removal
    const response = await common.deleteCertificate(certificate_id, handyman_id);

    return res.status(200).json({'message':response.message});
  } catch (error) {
    if (error?.status) return res.status(error.status).json({'error':error.message});
    else if (error?.message) return res.status(500).json({'error':error.message});
    else return res.status(422).json({error});
  }
};

module.exports = {deleteCertificateAPI};
