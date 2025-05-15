const ajv = require('../../services/common/ajv-validation');
const categoryService = require('../../services/admin/create-service-category');

const properties = {
  'category':{
    '$id':'#root/category',
    'type':'string',
    'pattern':'^[A-Za-z0-9 ]{2,40}$',
    'minLength':2,
    'maxLength':40,
    'examples':['Plumbing']
  },
  'file_path':{
    '$id':'#root/file_path',
    'type':['object', 'null'],
    'required':['fieldname', 'originalname', 'encoding', 'mimetype', 'buffer', 'size'],
    'additionalProperties':false,
    'properties':{
      'fieldname':{
        '$id':'#root/file_path/fieldname',
        'type':'string'
      },
      'originalname':{
        '$id':'#root/file_path/originalname',
        'type':'string'
      },
      'encoding':{
        '$id':'#root/file_path/encoding',
        'type':'string'
      },
      'mimetype':{
        '$id':'#root/file_path/mimetype',
        'type':'string',
        'enum':['image/svg']
      },
      'size':{
        '$id':'#root/file_path/size',
        'type':'integer',
        'minimum':1
      },
      'buffer':{
        '$id':'#root/file_path/buffer',
        'type':'object',
        'properties':{
          'type':{
            'type':'string',
            'const':'Buffer'
          },
          'data':{
            'type':'array',
            'items':{'type':'integer'}
          }
        }
      }
    }
  }
};

const bodyJsonSchema = {
  '$id':'#root',
  'type':'object',
  'required':['category', 'file_path'],
  'additionalProperties':false,
  'properties':properties
};

/**
 * Creates a new service category.
 * @param {object} req - HTTP request object
 * @param {object} res - HTTP response object
 * @returns {JSON} - Response JSON with success message or error
 */
const createServiceCategoryAPI = async (req, res) => {
  console.log('Function called');
  try {
    const {category} = req.body;
    const file_path = req.files?.[0] || null;
    console.log('Uploaded file mimetype:', file_path.mimetype);


    // Validate only one file is uploaded
    if (req.files?.length > 1) throw {'status':422, 'message':'Please upload only one file.'};

    // Validate request data using AJV and JSON schema
    ajv.ajvValidation(validationData, bodyJsonSchema);

    // Call service layer to create category
    const response = await categoryService.createServiceCategory(category, file_path);

    return res.status(200).json({...response});
  } catch (error) {
    if (error?.status) return res.status(error.status).json({'error':error.message});
    else if (error?.message) return res.status(500).json({'error':error.message});
    else return res.status(422).json({error});
  }
};

module.exports = {createServiceCategoryAPI};
