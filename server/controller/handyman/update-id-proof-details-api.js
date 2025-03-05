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
    'type':'string',
    'examples':['123456789'],
    'pattern':'^[0-9]+$'
  },
  'identity_type_id':{
    '$id':'#root/identity_type_id',
    'title':'Identity_type_id',
    'type':'string',
    'examples':[1],
    'pattern':'^[0-9]+$'
  },
  'file':{
    '$id':'#root/file',
    'type':'object',  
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
          'data':{
            '$id':'#root/file/buffer/data',
            'type':'object'
          }
        }
      }
    }
  }
};

const bodyJSONSchema = {
  'title':'Root',
  'type':'object',
  'required':['identity_number', 'identity_type_id', 'file'],
  'properties':properties,
  'additionalProperties':false
};

/**
 * Update ID Proof Details API
 * @param {Request} req
 * @param {Response} res
 * @returns {Response} JSON
 */

const updateIdProofDetailsAPI = async (req, res) => {
  try {
    const identity_id = req.parama;
    const handyman_id = req?.handyman?.handyman_id;
    const {identity_number, identity_type_id, file} = req.body;
    
    // Validate the request body using AJV and the defined JSON Schema
    ajvMethod.ajvValidation({...req.body, identity_id}, bodyJSONSchema);
    
    // Call the function to update the handyman's ID proof details
    const response = await handyman.updateIdProofDetails(identity_id, handyman_id, identity_number, identity_type_id, file);
    
    return res.status(200).json({...response});
  } catch (error) {
    if (error?.status) return res.status(error.status).json({'error':error.message});
    else if (error?.message) return res.status(500).json({'error':error.message});
    else return res.status(422).json({'error':error});
  }
};


module.exports = {updateIdProofDetailsAPI};