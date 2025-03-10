const ajvMethod = require('../../services/common/ajv-validation');
const properties = {
  'insurance_id':{
    '$id':'#root/insurance_id', 
    'title':'Insurance_id', 
    'type':'integer',
    'examples':[
      1
    ],
    'default':0
  },
  'policy_number':{
    '$id':'#root/policy_number', 
    'title':'Policy_number', 
    'type':'string',
    'default':'',
    'examples':[
      'POL123456'
    ],
    'pattern':'^.*$'
  },
  'issued_date':{
    '$id':'#root/issued_date', 
    'title':'Issued_date', 
    'type':'string',
    'default':'',
    'examples':[
      '2020-06-15'
    ],
    'pattern':'^.*$'
  },
  'expiry_date':{
    '$id':'#root/expiry_date', 
    'title':'Expiry_date', 
    'type':'string',
    'default':'',
    'examples':[
      '2024-06-15'
    ],
    'pattern':'^.*$'
  },
  'liability_proof_path':{
    '$id':'#root/liability_proof_path', 
    'title':'Liability_proof_path', 
    'type':'string',
    'default':'',
    'examples':[
      'uploads/insurance/23-proof.jpg'
    ],
    'pattern':'^.*$'
  }
};

const bodyJSONSchema = {
  'title':'Root',
  'type':'object',
  'required':['insurence_id', 'policy_number', 'issued_date', 'expiry_date', 'liability_proof_path'],
  'properties':properties,
  'additionalProperties':true
};

/**
 * Create or Update handyman portfolio details.
 * @param {Request} req - HTTP request
 * @param {Response} res - HTTP response.
 * @returns {Response<JSON>} Response message
 */

const createOrUpdateInsuranceAPI = async (req, res) => {
  try {
    const handymanId = req?.handyman?.handyman_id;
    const handymanInsuranceInfo = req.body;
    const insuranceFileDocument = req.files?.[0] || null;
  
    // Validate the request body using AJV and the defined JSON Schema
    ajvMethod.ajvValidation({...handymanInsuranceInfo, insuranceFileDocument}, bodyJSONSchema);
  
    // Call the function to create or update handyman license details
    const response = await handyman.createOrUpdateInsurance(insuranceFileDocument, handymanInsuranceInfo, handymanId);
  
    return res.status(response.status).json({'message':response.message});
  } catch (error) {
    if (error?.status) return res.status(error.status).json({'error':error.message});
    else if (error?.message) return res.status(500).json({'error':error.message});
    else return res.status(422).json({'error':error});
  }

};
module.exports = {createOrUpdateInsuranceAPI};


