const ajvMethod = require('../../services/common/ajv-validation');
const handyman = require('../../services/handyman/create-or-update-insurance');
const properties = {
  'insurance_id':{
    '$id':'#root/insurance_id', 
    'title':'Insurance_id', 
    'type':'string',
    'examples':[
      '1'
    ],
    'default':''
  },
  'insurance_type_id':{
    '$id':'#root/insurance_type_id', 
    'title':'Insurance_type_id', 
    'type':'string',
    'examples':[
      '1'
    ],
    'default':''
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
    'type':'object',
    'required':['fieldname', 'originalname', 'encoding', 'mimetype', 'buffer', 'size'],
    'additionalProperties':false,
    'properties':{
      'fieldname':{
        '$id':'#root/liability_proof_path/fieldname',
        'type':'string'
      },
      'originalname':{
        '$id':'#root/liability_proof_path/originalname',
        'type':'string'
      },
      'encoding':{
        '$id':'#root/liability_proof_path/encoding',
        'type':'string'
      },
      'mimetype':{
        '$id':'#root/liability_proof_path/mimetype',
        'type':'string',
        'enum':['image/jpeg', 'image/png', 'image/jpg', 'application/pdf']
      },
      'size':{
        '$id':'#root/liability_proof_path/size',
        'type':'integer'
      },
      'buffer':{
        '$id':'#root/liability_proof_path/buffer',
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
  'required':['insurance_id', 'insurance_type_id', 'policy_number', 'issued_date', 'expiry_date', 'liability_proof_path'],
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
    const insuranceFileDocument = req.files?.[0] 
      ? {
        'fieldname':req.files[0].fieldname,
        'originalname':req.files[0].originalname,
        'encoding':req.files[0].encoding,
        'mimetype':req.files[0].mimetype,
        'size':req.files[0].size,
        'buffer':{
          'type':'Buffer',
          'data':req.files[0].buffer.toJSON().data
        }
      }
      : null;

    // Validate the request body using AJV and the defined JSON Schema
    ajvMethod.ajvValidation({
      ...handymanInsuranceInfo,
      'liability_proof_path':insuranceFileDocument
    }, bodyJSONSchema);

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


