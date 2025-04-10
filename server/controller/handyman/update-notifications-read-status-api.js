const handyman = require('../../services/handyman/update-notifications-read-status');
const ajvMethod = require('../../services/common/ajv-validation');

const properties = {
  'notification_id':{
    'title':'Notification ID',
    'type':'string',
    'examples':['1'],
    'pattern':'^[0-9]+$'
  }
};
  
const paramsJSONSchema = {
  'title':'Root',
  'type':'object',
  'required':['notification_id'],
  'properties':properties,
  'additionalProperties':false
};

/**
 * Update Notification Read Status API
 * @param {Request} req => HTTP request
 * @param {Response} res => HTTP response
 * @returns {Response<JSON>} Success message contains notification read status updated sucessfully
 */
const updateNotificationsReadStatusAPI = async (req, res) => {
  try {
    const handyman_id = req?.handyman.handyman_id;

    // Extracting notification_id from the request parameters
    const {notification_id} = req.params;

    ajvMethod.ajvValidation(req.params, paramsJSONSchema);

    // Call the function to update notification to read status
    const response = await handyman.updateNotificationReadStatus(notification_id, handyman_id);
    return res.status(200).json(...response);
  } catch (err) {
    if (err?.status) return res.status(err.status).json({'error':err.message});
    else if (err?.message) return res.status(500).json({'error':err.message});
    else return res.status(422).json({'error':err});
  }
};

module.exports = {updateNotificationsReadStatusAPI};