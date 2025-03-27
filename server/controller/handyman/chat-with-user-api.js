const handyman = require('../../services/handyman/chat-with-user');
const ajvMethod = require('../../services/common/ajv-validation');

const properties = {
  'chat_id':{
    'title':'Chat ID',
    'type':'number',
    'examples':[1],
    'pattern':'^[0-9]+$'
  },
  'message':{
    'title':'Message',
    'type':'string',
    'examples':['Hello'],
    'minLength':1
  }
};

const bodyJSONSchema = {
  'title':'Root', 
  'type':'object',
  'required':['chat_id', 'message'],
  'properties':properties,
  'additionalProperties':false
};

/**
 * Send a message to a user
 * @param {request} req - HTTP request
 * @param {response} res - HTTP response
 * @returns {response<JSON>} Sucess or failure message
 */
const chatWithUserAPI = async (req, res) => {
  try {
    const handyman_id = req.handyman?.handyman_id;
    const {chat_id, message} = req.body;

    // Validate the request body using AJV and the defined JSON Schema
    ajvMethod.ajvValidation(req.body, bodyJSONSchema);

    // Call the function to chat with user
    const response = await handyman.chatWithUser(chat_id, handyman_id, message);

    return res.status(200).json({'message':response.message});
  } catch (error) {
    if (error?.status) return res.status(error.status).json({'error':error.message});
    else if (error?.message) return res.status(500).json({'error':error.message});
    else return res.status(422).json({'error':error});
  }
};

module.exports = {chatWithUserAPI};