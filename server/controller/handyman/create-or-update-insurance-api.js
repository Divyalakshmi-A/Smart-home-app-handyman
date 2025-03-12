const ajvMethod = require('../../services/common/ajv-validation');
const handyman = require('../../services/handyman/create-or-update-insurance');

const properties = {
  'insurance_type_id':{
    'title':'Insurance Type ID',
    'type':'string',
    'examples':['1'],
    'pattern':'^[0-9]+$'
  },
  'policy_number':{
    'title':'Policy Number',
    'type':'string',
    'default':'',
    'examples':['000123'],
    'pattern':'^[a-zA-Z0-9-]+$'
  },
  'issued_date':{  
    'title':'Insurance Issued Date',
    'type':'string',
    'default':'',
    'examples':['2020-06-15'],
    'pattern':'^[0-9]{4}-[0-9]{2}-[0-9]{2}$'
  },
  'expiry_date':{
    'title':'Insurance Expiry Date',
    'type':'string',
    'default':'',
    'examples':['2020-07-25'],
    'pattern':'^[0-9]{4}-[0-9]{2}-[0-9]{2}$'
  }
};

const bodyJSONSchema = {
  'type':'object',
  'required':['insurance_type_id', 'policy_number', 'issued_date', 'expiry_date'],
  'properties':properties,
  'additionalProperties':true
};

/**
 * Create or update insurance details.
 */
const createOrUpdateInsuranceAPI = async (req, res) => {
  try {
    const handymanId = req?.handyman?.handyman_id;
    const insuranceData = {...req.body}; 
    const insuranceFile = req.files?.[0] || null;

    if (!insuranceData.insurance_type_id) {
      return res.status(400).json({'error':'insurance_type_id is required'});
    }

    insuranceData.insurance_type_id = String(insuranceData.insurance_type_id);

    ajvMethod.ajvValidation(insuranceData, bodyJSONSchema);

    if (insuranceFile) {
      const allowedFormats = ['image/jpeg', 'image/png', 'image/jpg', 'application/pdf'];
      if (!allowedFormats.includes(insuranceFile.mimetype)) return res.status(400).json({'error':'Upload only JPG, JPEG, PNG, or PDF files'});
    }

    const response = await handyman.createOrUpdateInsurance(insuranceFile, insuranceData, handymanId);

    return res.status(response.status).json({'message':response.message});
  } catch (error) {
    // eslint-disable-next-line no-console
    console.log(error);
    if (error?.status) return res.status(error.status).json({'error':error.message});
    else if (error?.message) return res.status(500).json({'error':error.message});
    else return res.status(422).json({error});
  }
};

module.exports = {createOrUpdateInsuranceAPI};
