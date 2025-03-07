const handyman = require('../../services/handyman/create-or-update-base-charges');
const ajvMethod = require('../../services/common/ajv-validation');

const properties = {
  'price_id':{
    '$id':'#root/price_id',
    'title':'price ID',
    'type':'string',
    'examples':['1'],
    'pattern':'^[0-9]+$'
  },
  'service_id':{
    '$id':'#root/service_id',
    'title':'Service ID',
    'type':'string',
    'examples':['1'],
    'pattern':'^[0-9]+$'
  },
  'base_charge':{
    '$id':'#root/base_charge',
    'title':'Base_charge',
    'type':'number',
    'examples':[25.99],
    'multipleOf':0.01
  },
  'base_charge_type':{
    '$id':'#root/base_charge_type',
    'title':'Base_charge_type',
    'type':'string',
    'enum':[
      'Hourly'
    ]
  }
};

const bodyJSONSchema = {
  'title':'Root',
  'type':'object',
  'required':['service_id', 'base_charge', 'base_charge_type'],
  'properties':properties,
  'additionalProperties':true
};

/**
 * Create or Update handyman base charges.
 * @param {Request} req - HTTP request
 * @param {Response} res - HTTP response.
 * @returns {Promise<Response<JSON>>} Response message
 */
const createOrUpdateBaseChargesAPI = async (req, res) => {
  try {
    const handyman_id = req?.handyman?.handyman_id;

    const baseChargesDetails = req.body;

    // Validate the request body using AJV and the defined JSON Schema
    ajvMethod.ajvValidation(baseChargesDetails, bodyJSONSchema);

    // Call the function to create or update handyman base charges details
    const response = await handyman.createOrUpdateBaseCharges(handyman_id, baseChargesDetails);

    return res.status(response.status).json({'message':response.message});
  } catch (error) {
    if (error?.status) return res.status(error.status).json({'error':error.message});
    else if (error?.message) return res.status(500).json({'error':error.message});
    else return res.status(422).json({'error':error});
  }
};

module.exports = {createOrUpdateBaseChargesAPI};