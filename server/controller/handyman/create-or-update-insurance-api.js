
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
  },
  'insuranceFile':{
    '$id':'#root/files',
    'type':'array',
    'minItems':1,
    'maxItems':1, 
    'items':{
      'type':'object',
      'required':['fieldname', 'originalname', 'encoding', 'mimetype', 'buffer', 'size'],
      'additionalProperties':false,
      'properties':{
        'fieldname':{
          '$id':'#root/files/fieldname',
          'type':'string'
        },
        'originalname':{
          '$id':'#root/files/originalname',
          'type':'string'
        },
        'encoding':{
          '$id':'#root/files/encoding',
          'type':'string'
        },
        'mimetype':{
          '$id':'#root/files/mimetype',
          'type':'string',
          'enum':['image/jpeg', 'image/png', 'image/jpg', 'application/pdf'] 
        },
        'size':{
          '$id':'#root/files/size',
          'type':'integer',
          'minimum':1,  
          'maximum':5242880 
        },
        'buffer':{
          '$id':'#root/files/buffer',
          'type':'object',
          'properties':{
            'type':{
              'type':'string',
              'const':'Buffer'
            },
            'data':{
              'type':'array',
              'items':{
                'type':'integer'
              }
            }
          }
        }
      }
    }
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
    const insuranceFiles = req.files || [];

    // Ensure only one file is uploaded
    if (insuranceFiles.length > 1) {
      return res.status(400).json({'error':'Only one file can be uploaded'});
    }

    const insuranceFile = insuranceFiles.length === 1 ? insuranceFiles[0] : null;

    if (!insuranceData.insurance_type_id) {
      return res.status(400).json({'error':'insurance_type_id is required'});
    }

    insuranceData.insurance_type_id = String(insuranceData.insurance_type_id);

    // Validate request body using AJV schema
    ajvMethod.ajvValidation(insuranceData, bodyJSONSchema);

    // File validation (if a file is uploaded)
    if (insuranceFile) {
      const allowedFormats = ['image/jpeg', 'image/png', 'image/jpg', 'application/pdf'];

      if (!allowedFormats.includes(insuranceFile.mimetype)) {
        return res.status(400).json({'error':'Upload only JPG, JPEG, PNG, or PDF files'});
      }

      // Check file size (max 5MB)
      const maxFileSize = 5 * 1024 * 1024; 
      if (insuranceFile.size > maxFileSize) {
        return res.status(400).json({'error':'File size must be less than or equal to 5MB'});
      }
    }

    // Proceed with creating or updating insurance
    const response = await handyman.createOrUpdateInsurance(insuranceFile, insuranceData, handymanId);

    return res.status(response.status).json({'message':response.message});
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error(error); 

    if (error?.status) {
      return res.status(error.status).json({'error':error.message});
    } else if (error?.message) {
      return res.status(500).json({'error':error.message});
    } else {
      return res.status(422).json({'error':'Invalid request'});
    }
  }
};

module.exports = {createOrUpdateInsuranceAPI};

