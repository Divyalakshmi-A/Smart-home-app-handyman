const ajvMethod = require('../../services/common/ajv-validation');
const handyman = require('../../services/handyman/create-or-update-insurance');

const properties = {
  'insurance_id':{
    'title':'Insurance ID',
    'type':'string',
    'examples':['1'],
    'pattern':'^[0-9]+$'
  },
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
    'examples':['POL1234566'],
    'pattern':'^[a-zA-Z0-9-]{8,13}$',
    'minLength':8,
    'maxLength':13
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
    '$id':'#root/file',
    'type':['object', 'null'],
    'required':['fieldname', 'originalname', 'encoding', 'mimetype', 'buffer', 'size'],
    'additionalProperties':false,
    'properties':{
      'fieldname':{
        '$id':'#root/file/fieldname',
        'type':'string'
      },
      'originalname':{
        '$id':'#root/file/originalname',
        'type':'string'
      },
      'encoding':{
        '$id':'#root/file/encoding',
        'type':'string'
      },
      'mimetype':{
        '$id':'#root/file/mimetype',
        'type':'string',
        'enum':['image/jpeg', 'image/png', 'image/jpg', 'application/pdf']
      },
      'size':{
        '$id':'#root/file/size',
        'type':'integer'
      },
      'buffer':{
        '$id':'#root/file/buffer',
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
};

const bodyJSONSchema = {
  'title':'Root',
  'type':'object',
  'required':['insurance_type_id', 'policy_number', 'issued_date', 'expiry_date'],
  'properties':properties,
  'additionalProperties':false
};

/**
 * Create or update insurance details.
 * @param {Request} req - HTTP request
 * @param {Response} res - HTTP response.
 * @returns {Response<JSON>} Response message
 */
const createOrUpdateInsuranceAPI = async (req, res) => {
  try {
    const handymanId = req?.handyman?.handyman_id;
    const insuranceData = {...req.body};
    const insuranceFile = req.files?.[0] || null;

    // Ensure only one file is uploaded
    if (req.files.length > 1) return res.status(400).json({'error':'Only one file can be uploaded'});

    // Validate request body using AJV schema
    ajvMethod.ajvValidation({...insuranceData, insuranceFile}, bodyJSONSchema);

    // Proceed with creating or updating insurance
    const response = await handyman.createOrUpdateInsurance(insuranceFile, insuranceData, handymanId);

    return res.status(response.status).json({'message':response.message});
  } catch (error) {
    if (error?.status) return res.status(error.status).json({'error':error.message});
    else if (error?.message) return res.status(500).json({'error':error.message});
    else return res.status(422).json({'error':error});
  }
};

module.exports = {createOrUpdateInsuranceAPI};
