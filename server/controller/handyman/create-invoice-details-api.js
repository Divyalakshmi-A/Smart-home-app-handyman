const ajvMethod = require('../../services/common/ajv-validation');
const handyman = require('../../services/handyman/create-invoice-details');

const bodyJsonSchema = {
  'type':'object',
  'required':[
    'booking_id',
    'invoiceDetails'
  ],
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
        'required':[
          'item_name',
          'quantity',
          'unit_cost'
        ],
        'properties':{
          'item_name':{
            'title':'Item_name',
            'type':'string',
            'default':'',
            'pattern':'^[a-zA-Z0-9 $&()\\-_.#,]+$',
            'examples':['camera fixing !']
          },
          'quantity':{
            'title':'Quantity',
            'type':'integer',
            'examples':[12],
            'default':0
          },
          'unit_cost':{
            'title':'Unitcost',
            'type':'string',
            'pattern':'^(\\d{1,4}(\\.\\d{1,2})?)$',
            'examples':['1.23', '23.45', '245.5', '2345.90', '9999.99']
          }
        },
        'additionalProperties':false
      }
    },
    'invoiceDetails':{
      'title':'invoiceDetails',
      'type':'object',
      'required':[
        'duration',
        'price_per_hour',
        'due_date'
      ],
      'properties':{
        'duration':{
          'title':'Duration',
          'type':'string',
          'pattern':'^(\\d{1,2}(\\.\\d{1,2})?)$',
          'examples':['12.50']
        },
        'price_per_hour':{
          'title':'Price_per_hour',
          'type':'string',
          'pattern':'^(\\d{1,3}(\\.\\d{1,2})?)$',
          'examples':['100.50', '999.99']
        },
        'due_date':{
          'title':'Due_date',
          'type':'string',
          'format':'date',
          'default':'',
          'pattern':'^\\d{4}-\\d{2}-\\d{2}$',
          'examples':[
            '2025-12-29'
          ]
        }
      },
      'additionalProperties':false
    }
  },
  'additionalProperties':false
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
    ajvMethod.ajvValidation({booking_id, invoiceItems, invoiceDetails}, bodyJsonSchema);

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
