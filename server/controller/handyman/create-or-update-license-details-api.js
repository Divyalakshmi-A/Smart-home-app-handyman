const model = require('../../models/db-connection');
const handyman = require('../../services/handyman/create-or-update-license-details');
const ajvMethod = require('../../services/common/ajv-validation');

const properties = {
  'portfolio_id':{
    'title':'Portfolio ID',
    'type':'string',
    'examples':['1'],
    'pattern':'^[0-9]+$'
  },
  'title':{
    'title':'Title',
    'type':'string',
    'examples':['HVAC service'],
    'minLength':1,
    'maxLength':50
  },
  'description':{
    'title':'Description',
    'type':'string',
    'minLength':1,
    'maxLength':255
  },
  'file':{
    '$id':'#root/file',
    'type':'object',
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
        'enum':['image/jpeg', 'image/png', 'image/jpg', 'video/mp4']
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
  'required':['title', 'file'],
  'properties':properties,
  'additionalProperties':true
};

/**
 * Create or Update handyman portfolio details.
 * @param {Request} req - HTTP request
 * @param {Response} res - HTTP response.
 * @returns {Promise<Response<JSON>>} Response message
 */
const createOrUpdateLicenseDetailsAPI = async (req, res) => {
  try {
    const handymanId = req?.handyman?.handyman_id;
    const handymanLicenseInfo = req.body;
    const licenseFileDocument = req.files?.[0] || null;

    console.log(handymanLicenseInfo, licenseFileDocument);


    // Validate the request body using AJV and the defined JSON Schema
    // ajvMethod.ajvValidation({...handymanLicenseInfo, licenseFileDocument}, bodyJSONSchema);

    // Call the function to create or update handyman license details
    const response = await handyman.createOrUpdateLicenseDetails(licenseFileDocument, handymanLicenseInfo, handymanId);

    console.log(response);

    return res.status(200).json({...response});
  } catch (error) {
    if (error?.status) return res.status(error.status).json({'error':error.message});
    else if (error?.message) return res.status(500).json({'error':error.message});
    else return res.status(422).json({'error':error});
  }
};

module.exports = {createOrUpdateLicenseDetailsAPI};