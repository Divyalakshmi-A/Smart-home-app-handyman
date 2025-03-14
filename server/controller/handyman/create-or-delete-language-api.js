const ajvMethod = require('../../services/common/ajv-validation');
const languageService = require('../../services/handyman/create-or-delete-language');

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
 * @param {request} req - HTTP request containing handyman ID and languages to modify.
 * @param {response} res - HTTP response to send the result.
 * @returns {Response<JSON>} message indicating success or failure.
 */
const createOrDeleteLanguagesAPI = async (req, res) => {
  try {
    // Extract the handyman ID from the request object
    const handyman_id = req?.handyman?.handyman_id;
    
    // Extract languages to add and remove from the request body
    const {languagesToAdd, languagesToRemove} = req.body;

    // Validate the input body against the defined schema
    ajvMethod.ajvValidation(req.body, bodyJsonSchema);

    // Call the service function to update handyman's languages 
    const response = await languageService.updateLanguages(handyman_id, languagesToAdd, languagesToRemove);

    // Return success response with status 200
    return res.status(200).json({...response});
  } catch (err) {
    if (err?.status) return res.status(err.status).json({'error':err.message});
    else if (err?.message) return res.status(400).json({'error':err.message});
    return res.status(422).json({'error':err});
  }
};

module.exports = {createOrDeleteLanguagesAPI};
