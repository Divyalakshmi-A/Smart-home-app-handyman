const handyman = require('../../services/handyman/get-specific-booking-details');
const ajvMethod = require('../../services/common/ajv-validation');

const properties = {
  'booking_id':{
    'title':'Booking ID',
    'type':'string',
    'examples':['1'],
    'pattern':'^[0-9]+$'
  }
};

const paramsJSONSchema = {
  'title':'Root',
  'type':'object',
  'required':['booking_id'],
  'properties':properties,
  'additionalProperties':false
};

/**
 * Get Specific Handyman Details Based on Booking Id.
 * @param {request} req => HTTP request
 * @param {response} res => HTTP response.
 * @returns {response<JSON>} Specific Booking Details
 */
const getSpecificBookingDetailsAPI = async (req, res) => {
  try {
    // Get the booking ID from request parameters
    const {booking_id} = req.params;

    // Extract handyman ID from the authenticated token
    const handyman_id = req?.handyman?.handyman_id; 

    if (!handyman_id) {
      return res.status(401).json({'error':'Unauthorized. Handyman ID is missing.'});
    }

    // Validate request parameters against JSON schema
    ajvMethod.ajvValidation(req.params, paramsJSONSchema);

    // Pass handyman ID along with booking ID to fetch details
    const response = await handyman.getSpecificBookingDetails(booking_id, handyman_id);
    
    return res.status(200).json({...response});
  } catch (err) {
    if (err?.status) return res.status(err.status).json({'error':err.message});
    else if (err?.message) return res.status(500).json({'error':err.message});
    else return res.status(422).json({'error':err});
  }
};

module.exports = {getSpecificBookingDetailsAPI};
