const ajvMethod = require('../../services/common/ajv-validation');
const handyman = require('../../services/handyman/create-or-update-insurance');

const properties = {
  'insurance_type_id':{'type':'string'},
  'policy_number':{'type':'string'},
  'issued_date':{'type':'string'},
  'expiry_date':{'type':'string'},
  'liability_proof_path':{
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
  'type':'object',
  'required':['insurance_type_id', 'policy_number', 'issued_date', 'expiry_date', 'liability_proof_path'],
  'properties':properties
};

/**
 * Create or update insurance details.
 */
const createOrUpdateInsuranceAPI = async (req, res) => {
  try {
    const handymanId = req?.handyman?.handyman_id;
    const insuranceData = req.body;

    const insuranceFile = req.files?.[0] ? {
      'fieldname':req.files[0].fieldname,
      'originalname':req.files[0].originalname,
      'encoding':req.files[0].encoding,
      'mimetype':req.files[0].mimetype,
      'size':req.files[0].size,
      'buffer':req.files[0].buffer.toJSON().data
    } : null;

    ajvMethod.ajvValidation({...insuranceData, 'liability_proof_path':insuranceFile}, bodyJSONSchema);

    const response = await handyman.createOrUpdateInsurance(insuranceFile, insuranceData, handymanId);

    return res.status(response.status).json({'message':response.message});
  } catch (error) {
    return res.status(error.status || 500).json({'error':error.message});
  }
};

module.exports = {createOrUpdateInsuranceAPI};
