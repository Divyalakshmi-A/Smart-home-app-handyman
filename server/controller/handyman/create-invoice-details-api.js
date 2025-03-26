const ajvMethod = require('../../services/common/ajv-validation');
const OrderService = require('../../services/handyman/create-invoice-details');

const bodyJsonSchema = {
  'type':'object',
  'required':[
    'booking_id',
    'serviceDetails'
  ],
  'properties':{
    'invoiceItems':{
      'title':'invoiceItems', 
      'type':'array',
      'default':[],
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
            'pattern':'^[a-zA-Z !$]+$',
            'examples':[
              'camera fixing !'
            ]
          },
          'quantity':{
            'title':'Quantity', 
            'type':'integer',
            'examples':[
              12
            ],
            'default':0
          },
          'unit_cost':{ 
            'title':'Unitcost',
            'type':'string',
            'pattern':'^(\\d{1,4}(\\.\\d{1,2})?)$',
            'examples':['1.23', '23.45', '245.5', '2345.90', '9999.99']
          }
        }
      }
    },
    'serviceDetails':{
      'title':'Servicedetails', 
      'type':'object',
      'required':[
        'duration',
        'price_per_hour',
        'due_date'
      ],
      'properties':{
        'duration':{ 
          'title':'Duration', 
          'type':'number',
          'examples':[
            2.5
          ],
          'default':0.0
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
      }
    },
    'additionalProperties':false
  }
};

/**
 * API handler for creating invoice details.
 * 
 * @param {Object} req - Express request object containing booking details.
 * @param {Object} res - Express response object for sending responses.
 * @returns {Promise<void>} - Sends a JSON response with success or error details.
 */
const createInvoiceDetailsAPI = async (req, res) => {
  try {
    /**
     * - Extracts the handyman ID from the request token.
     * - Retrieves the `booking_id` from request parameters.
     * - Extracts `invoiceItems` and `serviceDetails` from the request body.
     * - Validates the request payload using AJV schema validation.
     * - Calls the `createInvoiceDetails` service to store the invoice data.
     * - Returns the appropriate response based on the service result.
     */
    const handymanId = req.handyman?.handyman_id;
    const {booking_id} = req.params;
    const {invoiceItems, serviceDetails} = req.body;   

    ajvMethod.ajvValidation({booking_id, invoiceItems, serviceDetails}, bodyJsonSchema);

    // Call the createInvoiceDetails service
    const response = await OrderService.createInvoiceDetails(handymanId, booking_id, invoiceItems, serviceDetails);

    // Send a successful response with the appropriate status and message
    return res.status(response.status).json({'message':response.message, 'data':response.data});
  } catch (error) {
    // Handle errors and return the appropriate HTTP status code and error message
    if (error?.status) return res.status(error.status).json({'error':error.message}); 
    else if (error?.message) return res.status(500).json({'error':error.message}); 
    else return res.status(422).json({'error':error}); 
  }
};

module.exports = {createInvoiceDetailsAPI};
