const ajvMethod = require('../../services/common/ajv-validation');
const handyman = require('../../services/payment/verify-otp-for-payment-confirmation');

const properties = {
  'invoice_id':{
    'title':'Invoice ID',
    'type':'string',
    'examples':['1'],
    'pattern':'^[0-9]+$'
  },
  'entered_otp':{
    'title':'Entered otp',
    'type':'string',
    'examples':['896541'],
    'pattern':'^[0-9]{6}$'
  }
};

const reqJSONSchema = {
  'title':'Root',
  'type':'object',
  'required':['invoice_id', 'entered_otp'],
  'properties':properties,
  'additionalProperties':false
};

/**
 * Verify otp for payment confirmation based on invoice_id.
 * @param {request} req => HTTP request
 * @param {response} res => HTTP response.
 * @returns {response<JSON>} message
 */
const verifyOtpForPaymentConfirmationAPI = async (req, res) => {
  try {
    const {invoice_id} = req.params;

    const {entered_otp} = req.body;

    const handyman_id = req?.handyman?.handyman_id;

    // Validate request parameters against JSON schema
    ajvMethod.ajvValidation({...req.body, invoice_id}, reqJSONSchema);

    // Update chat status to read using chat_id.
    const response = await handyman.verifyOtpForPaymentConfirmation(invoice_id, entered_otp, handyman_id);

    return res.status(response.status).json({'message':response.message});
  } catch (err) {
    if (err?.status) return res.status(err.status).json({'error':err.message});
    else if (err?.message) return res.status(500).json({'error':err.message});
    else return res.status(422).json({'error':err});
  }
};

module.exports = {verifyOtpForPaymentConfirmationAPI};