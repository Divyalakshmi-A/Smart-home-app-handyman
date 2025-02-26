const ajvMethod = require('../../services/common/ajv-validation');
const user = require('../../services/handyman/update-preferred-locations');

const properties = {
  'service_area_id':{
    '$id':'#root/service_area_id', 
    'title':'Service_area_id', 
    'type':'integer',
    'examples':[1],
    'default':0
  },
  'state':{
    '$id':'#root/state', 
    'title':'State', 
    'type':'string',
    'default':'',
    'examples':['California'],
    'pattern':'^.*$'
  },
  'city':{
    '$id':'#root/city', 
    'title':'City', 
    'type':'string',
    'default':'',
    'examples':['LosAngeles']
  },
  'postal_code':{
    '$id':'#root/postalCode',
    'title':'Postal Code',
    'type':'string',
    'default':'',
    'examples':['90001'],
    'pattern':'^[0-9]+$',
    'minLength':4,
    'maxLength':5
  },
  'is_selected':{
    '$id':'#root/is_selected',
    'title':'Is Selected',
    'type':'boolean',
    'examples':[true],
    'default':true
  }
};

const bodyJsonSchema = {
  'type':'object',
  'required':['preferredLocations'],
  'properties':{
    'preferences':{
      'type':'array',
      'items':{
        'type':'object',
        'required':['service_area_id', 'state', 'city', 'is_selected'],
        'properties':properties,
        'additionalProperties':false
      },
      'minItems':1
    }
  },
  'additionalProperties':true
};

/**
 * Update handyman preferred location API.
 * @param {request} req => HTTP request
 * @param {response} res => HTTP response.
 * @returns {Response<JSON>} message
 */
const updatePreferredLocationsAPI = async (req, res) => {
  try {
    const handyman_id = req?.handyman?.handyman_id;

    const {preferredLocations} = req.body;

    // Validate the input body
    ajvMethod.ajvValidation(req.body, bodyJsonSchema);

    // Update the user preferences
    const response = await user.updatePreferredLocations(handyman_id, preferredLocations);

    return res.status(200).json({...response});
  } catch (err) {
    if (err?.status) return res.status(err.status).json({'error':err.message});
    else if (err?.message) return res.status(500).json({'error':err.message});
    else return res.status(422).json({'error':err});
  }
};

module.exports = {updatePreferredLocationsAPI};