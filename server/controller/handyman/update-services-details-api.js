const ajvMethod = require('../../services/common/ajv-validation');
const handyman = require('../../services/handyman/update-services-details');

const properties = {
  'service_id':{
    '$id':'#root/service_id',
    'title':'Service Id',
    'type':['integer', 'null'],
    'examples':[1],
    'default':1
  },
  'category_id':{
    'title':'category_id',
    'type':'integer',
    'examples':[1],
    'default':1
  },
  'is_active':{
    '$id':'#root/is_active',
    'title':'Is Active',
    'type':'boolean',
    'examples':[true],
    'default':true
  }
};

const bodyJsonSchema = {
  'type':'object',
  'required':['preferredServices'],
  'properties':{
    'preferredServices':{
      'type':'array',
      'items':{
        'type':'object',
        'required':['service_id', 'category_id'],
        'properties':properties,
        'additionalProperties':false
      },
      'minItems':1
    }
  },
  'additionalProperties':false
};

/**
 * Update handyman service details API.
 * @param {request} req => HTTP request
 * @param {response} res => HTTP response.
 * @returns {Response<JSON>} message
 */
const updateServicesDetailsAPI = async (req, res) => {
  try {
    const handyman_id = req?.handyman?.handyman_id;

    const {preferredServices} = req.body;

    // Validate the input body
    ajvMethod.ajvValidation(req.body, bodyJsonSchema);

    // Update handyman preferred services
    const response = await handyman.updateServicesDetails(handyman_id, preferredServices);

    return res.status(200).json({...response});
  } catch (err) {
    if (err?.status) return res.status(err.status).json({'error':err.message});
    else if (err?.message) return res.status(500).json({'error':err.message});
    else return res.status(422).json({'error':err});
  }
};

module.exports = {updateServicesDetailsAPI};