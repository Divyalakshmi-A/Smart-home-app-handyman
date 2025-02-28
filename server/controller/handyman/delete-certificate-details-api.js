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
 * Delete certificate API
 * @param {Request} req
 * @param {Response} res
 * @returns {response <JSON>} Message
 */

const deleteCertificateAPI = async (req, res) => {
  try {
    const {certificate_id} = req.params;
    const handyman_id = req.handyman?.handyman_id;
    // eslint-disable-next-line no-console
    console.log(handyman_id);

    // Check if handyman_id exists
    if (!handyman_id) {
      return res.status(400).json({'error':'Handyman ID is missing in request'});
    }

    // Sending data to AJV validation
    ajv.ajvValidation(req.params, paramJSONSchema);

    
    const response = await common.deleteCertificate(certificate_id, handyman_id);

    return res.status(200).json({'message':response.message});

  } catch (error) {

    if (error?.status) return res.status(error.status).json({'error':error.message});
    else if (error?.message) return res.status(500).json({'error':error.message});
    else return res.status(422).json({error});
  }
};

module.exports = {deleteCertificateAPI};
