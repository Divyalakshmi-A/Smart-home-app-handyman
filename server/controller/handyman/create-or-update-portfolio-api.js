const handyman = require('../../services/handyman/create-or-update-portfolio');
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
  'removedMediaIds':{
    'title':'Removed Media IDs',
    'type':'array',
    'items':{
      'type':'string',
      'pattern':'^[0-9]+$'
    },
    'examples':['1', '2']
  },
  'file':{
    '$id':'#root/file',
    'type':'array',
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
  'required':['title'],
  'properties':properties,
  'additionalProperties':false
};

/**
 * Create or Update handyman portfolio details.
 * @param {Request} req - HTTP request
 * @param {Response} res - HTTP response.
 * @returns {Promise<Response<JSON>>} Response message
 */
const createOrUpdatePortfolioAPI = async (req, res) => {
  try {
    const handyman_id = req?.handyman?.handyman_id;
    const portfolioDetails = req.body;
    const file = req.files || [];
    const removedMediaIds = req.body.removedMediaIds ? JSON.parse(req.body.removedMediaIds) : [];

    // Limit the number of files to be uploaded
    if (req.files?.length > 10) throw {'message':'Limit exceeded. Only ten portfolio file can be uploaded', 'status':400};

    // Validate the request body using AJV and the defined JSON Schema
    ajvMethod.ajvValidation({...portfolioDetails, removedMediaIds, file}, bodyJSONSchema);

    // Call the function to create or update handyman portfolio details
    const response = await handyman.createOrUpdatePortfolio(handyman_id, portfolioDetails, file, removedMediaIds);
    
    return res.status(200).json({...response});
  } catch (error) {
    if (error?.status) return res.status(error.status).json({'error':error.message});
    else if (error?.message) return res.status(500).json({'error':error.message});
    else return res.status(422).json({'error':error});
  }
};

module.exports = {createOrUpdatePortfolioAPI};