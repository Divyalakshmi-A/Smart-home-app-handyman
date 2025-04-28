const ajvMethod = require('../../services/common/ajv-validation');
const handyman = require('../../services/handyman/create-invoice-details');

const bodyJsonSchema = {
  'type':'object',
  'required':['booking_id', 'invoiceDetails'],
  'additionalProperties':false,
  'properties':{
    'booking_id':{
      'title':'Booking ID',
      'type':'string',
      'pattern':'^[0-9]+$',
      'examples':['12345']
    },
    'invoiceItems':{
      'title':'invoiceItems',
      'type':'array',
      'items':{
        'title':'Items',
        'type':'object',
        'required':['item_name', 'unit_cost'],
        'additionalProperties':false,
        'properties':{
          'item_name':{
            'title':'Item_name',
            'type':'string',
            'default':'',
            'minLength':3,
            'maxLength':255,
            'pattern':'^[a-zA-Z0-9 $&()\\-_.#,]+$',
            'examples':['camera and battery']
          },
          'quantity':{
            'title':'Quantity',
            'type':'integer',
            'default':1,
            'examples':[12],
            'minimum':1,
            'maximum':999
          },
          'unit_cost':{
            'title':'Unitcost',
            'type':'string',
            'pattern':'^(?!0(\\.00?)?$)(0|[1-9]\\d{0,2})(\\.\\d{1,2})?$',
            'examples':['1.23', '23.45', '245.5', '2345.90', '9999.99']
          }
        }
      }
    },
    'invoiceDetails':{
      'title':'invoiceDetails',
      'type':'object',
      'required':['duration', 'price_per_hour'],
      'additionalProperties':false,
      'properties':{
        'duration':{
          'title':'Duration',
          'type':'string',
          'pattern':'^(?!0(\\.00?)?$)(0|[1-9]\\d{0,2})(\\.\\d{1,2})?$',
          'examples':['12.50']
        },
        'price_per_hour':{
          'title':'Price_per_hour',
          'type':'string',
          'pattern':'^(?!0(\\.00?)?$)(0|[1-9]\\d{0,2})(\\.\\d{1,2})?$',
          'examples':['100.50', '999.99']
        }
      }
    }
  }
};

/**
 * Create invoice details based on booking_id
 * 
 * @param {Request} req - HTTP request
 * @param {Response} res - HTTP response
 * @returns {Response<JSON>} Response message
 */
const createInvoiceDetailsAPI = async (req, res) => {
  try {
    // Extract the handyman ID from the request object (if available)
    const handymanId = req.handyman?.handyman_id;
    
    // Extract booking_id from request parameters
    const {booking_id} = req.params;
    
    // Extract invoice details and items from the request body
    const {invoiceItems, invoiceDetails} = req.body;   

    // Validate request data using AJV schema validation
    ajvMethod.ajvValidation({...req.body, booking_id}, bodyJsonSchema);

    // Call the service function to create invoice details
    const response = await handyman.createInvoiceDetails(handymanId, booking_id, invoiceItems, invoiceDetails);

    // Send a successful response with status, message, and data
    return res.status(response.status).json({'message':response.message});
  } catch (error) {
    if (error?.status) return res.status(error.status).json({'error':error.message});
    else if (error?.message) return res.status(500).json({'error':error.message});
    else return res.status(422).json({'error':error});
  }
};

module.exports = {createInvoiceDetailsAPI};
