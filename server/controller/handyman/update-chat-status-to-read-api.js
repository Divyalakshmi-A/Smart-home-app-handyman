const handyman = require('../../services/handyman/update-chat-status-to-read');
const ajvMethod = require('../../services/common/ajv-validation');

const properties = {
  'chat_id':{
    'title':'Chat ID',
    'type':'string',
    'examples':['1'],
    'pattern':'^[0-9]+$'
  }
};

const paramsJSONSchema = {
  'title':'Root',
  'type':'object',
  'required':['chat_id'],
  'properties':properties,
  'additionalProperties':false
};

/**
 * Update chat status to read based on chat Id.
 * @param {request} req => HTTP request
 * @param {response} res => HTTP response.
 * @returns {response<JSON>} message
 */
const updateChatStatusToReadAPI = async (req, res) => {
  try {
    
    const {chat_id} = req.params;

    const handyman_id = req?.handyman?.handyman_id;

    // Validate request parameters against JSON schema
    ajvMethod.ajvValidation(req.params, paramsJSONSchema);

    // Update chat status to read using chat_id.
    const response = await handyman.updateChatStatusToRead(chat_id, handyman_id);

    return res.status(response.status).json({'message':response.message});
  } catch (err) {
    if (err?.status) return res.status(err.status).json({'error':err.message});
    else if (err?.message) return res.status(500).json({'error':err.message});
    else return res.status(422).json({'error':err});
  }
};

module.exports = {updateChatStatusToReadAPI};