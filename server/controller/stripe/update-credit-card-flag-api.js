const ajvMethod = require('../../services/common/ajv-validation');
const stripe = require('../../services/stripe/update-credit-card-flag');

const properties = {
  'setup_intent_id':{
    'title':'Setup Intent ID',
    'type':'string',
    'examples':['seti_1RYk28C87z2txC5e239tt']
  }
};

const reqJSONSchema = {
  'title':'Root',
  'type':'object',
  'required':['setup_intent_id'],
  'properties':properties,
  'additionalProperties':false
};

/**
 * Update credit card availability and set default payment method in Stripe.
 * 
 * @param {Request} req - HTTP request
 * @param {Response} res - HTTP response.
 * @returns {Response<JSON>} Response message
 */
const updateCreditCardFlag = async (req, res) => {
  try {
    const {setup_intent_id} = req?.params;

    // Validate request parameters against JSON schema
    ajvMethod.ajvValidation({...req.params}, reqJSONSchema);

    // Passing the handyman id to the update credit card availability
    const response = await stripe.updateCreditCardFlag(req?.handyman?.handyman_id, setup_intent_id);

    return res.status(200).json({...response});
  } catch (err) {
    if (err?.status) return res.status(err.status).json({'error':err.message});
    else return res.status(500).json({'error':err.message});
  }
};

module.exports = {updateCreditCardFlag};