const ajvMethod = require('../../services/common/ajv-validation');
const languageService = require('../../services/handyman/create-or-delete-language');
const model = require('../../models/db-connection');

// Define the JSON schema for request body validation
const bodyJsonSchema = {
  'type':'object',
  'required':['languagesToAdd', 'languagesToRemove'],
  'properties':{
    'languagesToAdd':{
      'type':'array',
      'items':{
        'type':'string',
        'pattern':'^[A-Za-z ]{2,40}$',
        'minLength':2,
        'maxLength':40
      },
      'minItems':0
    },
    'languagesToRemove':{
      'type':'array',
      'items':{'type':'integer'},
      'minItems':0
    }
  },
  'additionalProperties':false,
  'allOf':[
    {
      'not':{
        'properties':{
          'languagesToAdd':{'maxItems':0},
          'languagesToRemove':{'maxItems':0}
        }
      }
    }
  ]
};

/**
 * Create or Delete handyman languages API.
 * @param {request} req - HTTP request
 * @param {response} res - HTTP response.
 * @returns {Response<JSON>} message
 */
const createOrDeleteLanguagesAPI = async (req, res) => {
  try {
    const handyman_id = req?.handyman?.handyman_id;
    const {languagesToAdd, languagesToRemove} = req.body;

    // Validate the input body against the defined schema
    ajvMethod.ajvValidation(req.body, bodyJsonSchema);

    // Initialize database models
    const db = await model.initializeModels();

    // Call service function (which handles transactions internally)
    const response = await languageService.updateLanguages(handyman_id, languagesToAdd, languagesToRemove, db);

    return res.status(200).json({...response});
  } catch (err) {
    // Handle errors and send appropriate response
    if (err?.status) return res.status(err.status).json({'error':err.message});
    else if (err?.message) return res.status(400).json({'error':err.message});
    return res.status(422).json({'error':err});
  }
};

module.exports = {createOrDeleteLanguagesAPI};
