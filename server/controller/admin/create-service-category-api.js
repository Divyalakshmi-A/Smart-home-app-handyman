const ajv = require('../../services/common/ajv-validation');
const categoryService = require('../../services/admin/create-service-category');

const properties = {
  'category':{
    'type':'string',
    'pattern':'^[A-Za-z0-9 ]{2,40}$',
    'minLength':2,
    'maxLength':40,
    'examples':['Smart Home Installation Setup']
  },
  'file_path':{
    'type':['object'],
    'required':['fieldname', 'originalname', 'encoding', 'mimetype', 'buffer', 'size'],
    'additionalProperties':false,
    'properties':{
      'fieldname':{
        'type':'string'
      },
      'originalname':{
        'type':'string'
      },
      'encoding':{
        'type':'string'
      },
      'mimetype':{
        'type':'string',
        'enum':['image/svg+xml']
      },
      'size':{
        'type':'integer',
        'minimum':1
      },
      'buffer':{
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
  try {
    const {category} = req.body;
    const file_path = req.files?.[0] || null;
   
    // Validate only one file is uploaded
    if (req.files?.length > 1) throw {'status':422, 'message':'Please upload only one file.'};

    if (!file_path) throw {'status':422, 'message':'SVG file upload is mandatory for adding a new category.'};

    // Validate request data using AJV and JSON schema
    ajv.ajvValidation({...req.body, file_path}, bodyJsonSchema);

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