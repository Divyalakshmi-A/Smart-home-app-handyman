const handyman = require('../../services/handyman/update-id-proof-details');
const ajvMethod = require('../../services/common/ajv-validation');

const properties = {
  'identity_id':{
    '$id':'#root/identity_id',
    'title':'Identity_id',
    'type':'string',
    'examples':[1],
    'pattern':'^[0-9]+$'
  },
  'identity_number':{
    '$id':'#root/identity_number',
    'title':'Identity_number',
    'type':['string'],
    'default':'',
    'examples':['123456789'],
    'pattern':'^[a-zA-Z0-9-]+$',
    'minLength':5,
    'maxLength':20
  },
  'identity_type_id':{
    '$id':'#root/identity_type_id',
    'title':'Identity_type_id',
    'type':['string'],
    'default':'',
    'examples':[1],
    'pattern':'^[0-9]+$'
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
  'properties':properties,
  'additionalProperties':false
};

/**
 * Update ID Proof Details API
 * @param {Request} req => HTTP request
 * @param {Response} res => HTTP response
 * @returns {Response<JSON>} Sucess message contains ID proof details updated sucessfully
 */
const updateIdProofDetailsAPI = async (req, res) => {
  try {
    // Get the identity_id from the request parameters
    const {identity_id} = req.params;
    const handyman_id = req?.handyman?.handyman_id;

    // Get the identity_number and identity_type_id from the request body
    const {identity_number=undefined, identity_type_id=undefined} = req.body;

    // Get the file from the request
    const file = req.files?.[0];

    // If two or more files are present throws error
    if (req.files?.length > 1) throw {'status':422, 'message':'Please upload only one file.'};

    // Validate the request body using AJV and the defined JSON Schema
    ajvMethod.ajvValidation({...req.body, identity_id, file}, bodyJSONSchema);
    
    // Passing the identity_id, handyman_id, identity_number, identity_type_id and file to the function
    const response = await handyman.updateIdProofDetails(+identity_id, handyman_id, identity_number, +identity_type_id, file);
    
    return res.status(200).json({...response});
  } catch (error) {
    if (error?.status) return res.status(error.status).json({'error':error.message});
    else if (error?.message) return res.status(500).json({'error':error.message});
    else return res.status(422).json({'error':error});
  }
};


module.exports = {updateIdProofDetailsAPI};