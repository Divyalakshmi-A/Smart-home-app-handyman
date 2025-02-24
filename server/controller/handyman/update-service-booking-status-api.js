const handyman = require('../../services/handyman/update-service-booking-status');
const ajvMethod = require('../../services/common/ajv-validation');

const properties = {
  'booking_id':{
    '$id':'#root/booking_id',
    'title':'Booking_id',
    'type':'string',
    'examples':[3],
    'pattern':'^[0-9]+$'
  },
  'status':{
    '$id':'#root/status',
    'title':'Status',
    'type':'string',
    'enum':['Accepted', 'Rejected', 'Cancelled'],
    'examples':['Rejected']
  },
  'comment':{
    '$id':'#root/comment',
    'title':'Comment',
    'type':'string',
    'default':'',
    'examples':[
      'I\'m not available'
    ],
    'pattern':'^(?!\\s)[\\S\\s]{2,253}(?<!\\s)$',
    'minLength':3,
    'maxLength':255
  }
};

const bodyJSONSchema = {
  'title':'Root',
  'type':'object',
  'required':['booking_id', 'status'],
  'properties':properties,
  'additionalProperties':false
};

/**
 * Update service booking status API (Accepted , rejected, cancelled).
 * @param {request} req => HTTP request
 * @param {response} res => HTTP response.
 * @returns {Response<JSON>} message
 */
const updateServiceBookingStatusAPI = async (req, res) => {
  try {
    const handyman_id = req?.handyman?.handyman_id;

    const {booking_id} = req.query;
    const {status, comment} = req.body;

    // Validate the request body using AJV and the defined JSON Schema
    ajvMethod.ajvValidation({...req.body, booking_id}, bodyJSONSchema);

    // Call the function to update the booking status info
    const response = await handyman.updateServiceBookingStatus(booking_id, handyman_id, status, comment);

    return res.status(response.status).json({'message':response.message});
  } catch (error) {
    if (error?.status) return res.status(error.status).json({'error':error.message});
    else if (error?.message) return res.status(500).json({'error':error.message});
    else return res.status(422).json({'error':error});
  }
};

module.exports = {updateServiceBookingStatusAPI};