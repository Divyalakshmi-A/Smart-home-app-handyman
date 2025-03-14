
const handyman = require('../../services/handyman/create-or-update-license-details');
const ajvMethod = require('../../services/common/ajv-validation');

const properties = {
  'licenseId':{
    '$id':'#root/licenseId',
    'title':'License ID',
    'type':'string',
    'examples':[1],
    'pattern':'^[0-9]+$'
  },
  'licenseType':{
    '$id':'#root/licenseDetails/licenseType',
    'title':'License type',
    'type':'string',
    'examples':[
      1
    ],
    'pattern':'^[0-9]+$',
    'minLength':1,
    'maxLength':2
  },
  'licenseNumber':{
    '$id':'#root/licenseDetails/licenseNumber',
    'title':'License Number',
    'type':'string',
    'default':'',
    'examples':[
      'F236123'
    ],
    'pattern':'^[a-zA-Z0-9-]+$',
    'minLength':3,
    'maxLength':10
  },
  'licenseIssuedDate':{
    '$id':'#root/licenseDetails/licenseIssuedDate',
    'title':'License Issued date',
    'type':'string',
    'default':'',
    'examples':[
      '25-02-2020'
    ],
    'pattern':'^[0-9]{4}-[0-9]{2}-[0-9]{2}$'
  },
  'licenseExpiryDate':{
    '$id':'#root/licenseDetails/licenseExpiryDate',
    'title':'License expired date',
    'type':'string',
    'default':'',
    'examples':[
      '26-02-2025'
    ],
    'pattern':'^[0-9]{4}-[0-9]{2}-[0-9]{2}$'
  },
  'licenseFileDocument':{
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
  'required':['licenseType', 'licenseNumber', 'licenseIssuedDate', 'licenseExpiryDate'],
  'properties':properties,
  'additionalProperties':false
};

/**
 * Create or Update handyman portfolio details.
 * @param {Request} req - HTTP request
 * @param {Response} res - HTTP response.
 * @returns {Response<JSON>} Response message
 */
const createOrUpdateLicenseDetailsAPI = async (req, res) => {
  try {
    const handymanId = req?.handyman?.handyman_id;
    const handymanLicenseInfo = req.body;
    const licenseFileDocument = req.files?.[0] || null;

    // Limit the number of files to be uploaded
    if (req.files?.length > 1) throw {'message':'Limit exceeded. Only one license file can be uploaded', 'status':400};

    // Validate the request body using AJV and the defined JSON Schema
    ajvMethod.ajvValidation({...handymanLicenseInfo, licenseFileDocument}, bodyJSONSchema);

    // Call the function to create or update handyman license details
    const response = await handyman.createOrUpdateLicenseDetails(licenseFileDocument, handymanLicenseInfo, handymanId);

    return res.status(response.status).json({'message':response.message});
  } catch (error) {
    if (error?.status) return res.status(error.status).json({'error':error.message});
    else if (error?.message) return res.status(500).json({'error':error.message});
    else return res.status(422).json({'error':error});
  }
};

module.exports = {createOrUpdateLicenseDetailsAPI};