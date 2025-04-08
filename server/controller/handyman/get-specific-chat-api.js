const handyman = require('../../services/handyman/get-specific-chat');
const ajvMethod = require('../../services/common/ajv-validation');

const properties = {
  'booking_id':{
    'title':'Service ID',
    'type':'string',
    'examples':['1'],
    'pattern':'^[0-9]+$'
  },
  'chat_id':{
    'title':'Service ID',
    'type':'string',
    'examples':['1'],
    'pattern':'^[0-9]+$'
  }
};

const paramsJSONSchema = {
  'title':'Root',
  'type':'object',
  'required':['booking_id', 'chat_id'],
  'properties':properties,
  'additionalProperties':false
};

/**
 * Get Specific chat for handyman Based on booking Id and chat Id.
 * @param {request} req => HTTP request
 * @param {response} res => HTTP response.
 * @returns {response<JSON>} Handyman Specific chat details
 */
const getSpecificChatAPI = async (req, res) => {
  try {
    
    const {booking_id, chat_id} = req.params;

    const handyman_id = req?.handyman?.handyman_id;

    // Validate request parameters against JSON schema
    ajvMethod.ajvValidation(req.params, paramsJSONSchema);

    // Get Specific chat Based on booking_id and chat_id.
    const response = await handyman.getSpecificChat(booking_id, chat_id, handyman_id);

    return res.status(200).json({...response});
  } catch (err) {
    if (err?.status) return res.status(err.status).json({'error':err.message});
    else if (err?.message) return res.status(500).json({'error':err.message});
    else return res.status(422).json({'error':err});
  }
};

module.exports = {getSpecificChatAPI};