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
    'title':'policy Number',
    'type':'string',
    'default':'',
    'examples':[
      '000123'
    ],
    'pattern':'^[a-zA-Z0-9-]+$'
  },
  'issued_date':{
    'title':'Insurance Issued date',
    'type':'string',
    'default':'',
    'examples':[
      '25-02-2020'
    ],
    'pattern':'^[0-9]{4}-[0-9]{2}-[0-9]{2}$'
  },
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
    const insuranceData = req.body;
    const insuranceFile = req.files?.[0] || null;

    ajvMethod.ajvValidation({...insuranceData, insuranceFile}, bodyJSONSchema);

    const response = await handyman.createOrUpdateInsurance(insuranceFile, insuranceData, handymanId);

    return res.status(response.status).json({'message':response.message});
  } catch (error) {
    // eslint-disable-next-line no-console
    console.log(error);
    if (error?.status) return res.status(error.status).json({'error':error.message});
    else if (error?.message) return res.status(500).json({'error':error.message});
    else return res.status(422).json({'error':error});
  }
};

module.exports = {createOrUpdateInsuranceAPI};
