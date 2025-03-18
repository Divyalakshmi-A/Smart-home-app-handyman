const ajv = require('../../services/common/ajv-validation');
const handyman = require('../../services/handyman/upsert-certificate-details');

const properties = {
  'certificate_id':{
    '$id':'#root/certificateId',
    'title':'certificateId',
    'type':'string',
    'default':'',
    'examples':[
      '000123'
    ],
    'pattern':'^[0-9]+$',
    'minLength':1
  },
  'certification_number':{
    '$id':'#root/certificateNumber',
    'title':'certificateNumber',
    'type':['string'],
    'default':'',
    'examples':[
      '000123'
    ],
    'pattern':'^[a-zA-Z0-9-]+$',
    'minLength':3,
    'maxLength':20
  },
  'certificate_issued_date':{
    '$id':'#root/certificateIssuedDate',
    'title':'certificateIssuedDate',
    'type':'string',
    'default':'',
    'examples':[
      '2025-01-25'
    ],
    'pattern':'^[0-9]{4}-[0-9]{2}-[0-9]{2}$'
  },
  'certification_type_id':{
    '$id':'#root/certificateTypeId',
    'title':'certificateTypeId',
    'type':'string',
    'default':'',
    'examples':[
      '1'
    ],
    'pattern':'^[0-9]+$',
    'minLength':1,
    'maxLength':2
  },
  'certificate_expiry_date':{
    '$id':'#root/certificateExpiryDate',    
    'title':'certificateExpiryDate',
    'type':'string',
    'default':'',
    'examples':[
      '2025-02-25'
    ],
    'pattern':'^[0-9]{4}-[0-9]{2}-[0-9]{2}$'
  },
  'file':{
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
        'type':'integer',
        'minimum':1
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

const bodyJsonSchema = {
  '$id':'#root',
  'type':'object',
  'required':['certification_number', 'certification_type_id', 'certificate_issued_date', 'certificate_expiry_date'],
  'additionalProperties':false,
  'properties':properties
};

/**
 * Create or Update handyman certificate details.
 * @param {request} req => HTTP request
 * @param {response} res => HTTP response.
 * @returns {Response<JSON>} message
 */
const upsertCertificateDetailsAPI = async (req, res) => {
  try {
    const handyman_id = req?.handyman?.handyman_id;
    const certificateDetails = req.body;
    const file = req.files?.[0] || null;

    // If two or more files are present throws error
    if (req.files?.length > 1) throw {'status':422, 'message':'Please upload only one file.'};

    // If file is not present, remove it from validation to avoid errors
    const validationData = {...certificateDetails}; 

    if (file) validationData.file = file;

    // Validate the request body using AJV and the defined JSON Schema
    ajv.ajvValidation(validationData, bodyJsonSchema);

    // Create or Update handyman certificate details
    const response = await handyman.upsertCertificateDetails(handyman_id, certificateDetails, file);

    return res.status(200).json({...response});
  } catch (error) {
    if (error?.status) return res.status(error.status).json({'error':error.message}); 
    else if (error?.message) return res.status(500).json({'error':error.message});
    else return res.status(422).json({'error':error});
  }
};

module.exports = {upsertCertificateDetailsAPI};