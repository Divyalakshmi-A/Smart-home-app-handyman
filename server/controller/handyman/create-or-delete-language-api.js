const ajvMethod = require('../../services/common/ajv-validation');
const languageService = require('../../services/handyman/create-or-delete-language');
const model = require('../../models/db-connection');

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
      'items':{
        'type':'integer'
      },
      'minItems':0
    }
  },
  'additionalProperties':false
};

/**
 * Update handyman languages API.
 * @param {request} req => HTTP request
 * @param {response} res => HTTP response.
 * @returns {Response<JSON>} message
 */
const createOrDeleteLanguagesAPI = async (req, res) => {
  // Initialize database models
  const db = await model.initializeModels();

  // Start transaction
  const transaction = await db.sequelize.transaction();
  try {
    const handyman_id = req?.handyman?.handyman_id;
    const {languagesToAdd, languagesToRemove} = req.body;

    // Validate the input body
    ajvMethod.ajvValidation(req.body, bodyJsonSchema);

    // Update the handyman languages
    const response = await languageService.updateLanguages(handyman_id, languagesToAdd, languagesToRemove, db, transaction);

    // Commit transaction
    await transaction.commit();
    return res.status(200).json({...response});
  } catch (err) {
    // Rollback transaction
    await transaction.rollback();
    if (err?.status) return res.status(err.status).json({'error':err.message});
    else if (err?.message) return res.status(500).json({'error':err.message});
    else return res.status(422).json({'error':err});
  }
};

module.exports = {createOrDeleteLanguagesAPI};