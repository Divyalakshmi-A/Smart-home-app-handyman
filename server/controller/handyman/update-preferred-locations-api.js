const ajvMethod = require('../../services/common/ajv-validation');
const user = require('../../services/handyman/update-preferred-locations');
const model = require('../../models/db-connection');

const properties = {
  'service_area_id':{
    '$id':'#root/service_area_id',
    'title':'User Preference Id',
    'type':['integer', 'null'],
    'examples':[1],
    'default':1
  },
  'state':{
    'title':'State',
    'type':'string',
    'examples':['California'],
    'pattern':'^(?! )[A-Za-z ]{2,40}$',
    'minLength':2,
    'maxLength':40
  },
  'city':{
    'title':'City',
    'type':'string',
    'examples':['Los Angeles'],
    'pattern':'^(?! )[\\p{L}\'’‘ʻ\\-\\.\\s]{2,50}$',
    'minLength':2,
    'maxLength':50
  }
};

const bodyJsonSchema = {
  'type':'object',
  'required':['preferredLocations'],
  'properties':{
    'preferredLocations':{
      'type':'array',
      'items':{
        'type':'object',
        'required':['service_area_id', 'state', 'city'],
        'properties':properties,
        'additionalProperties':false
      },
      'minItems':1
    }
  },
  'additionalProperties':false
};

/**
 * Update handyman preferred location API.
 * @param {request} req => HTTP request
 * @param {response} res => HTTP response.
 * @returns {Response<JSON>} message
 */
const updatePreferredLocationsAPI = async (req, res) => {
  // Initialize database models
  const db = await model.initializeModels();

  // Start transaction
  const transaction = await db.sequelize.transaction();
  try {
    const handyman_id = req?.handyman?.handyman_id;

    const {preferredLocations} = req.body;

    // Validate the input body
    ajvMethod.ajvValidation(req.body, bodyJsonSchema);

    // Update the user preferred locations
    const response = await user.updatePreferredLocations(handyman_id, preferredLocations, db, transaction);

    // Commit transaction
    await transaction.commit();
    return res.status(200).json({...response});
  } catch (err) {
    //  Rollback transaction
    await transaction.rollback();
    if (err?.status) return res.status(err.status).json({'error':err.message});
    else if (err?.message) return res.status(500).json({'error':err.message});
    else return res.status(422).json({'error':err});
  }
};

module.exports = {updatePreferredLocationsAPI};