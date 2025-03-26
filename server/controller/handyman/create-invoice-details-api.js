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
            'type':'number',
            'examples':[
              2.5
            ],
            'default':0.0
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
          'type':'number',
          'examples':[
            100.50
          ],
          'default':0.0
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

const createInvoiceDetailsAPI = async (req, res) => {
  try {
    // Fetch handyman ID from token
    const handymanId = req.handyman?.handyman_id;
    const {booking_id} = req.params;
    const {invoiceItems, serviceDetails} = req.body;   

    // Validate request body including booking_id
    ajvMethod.ajvValidation({booking_id, invoiceItems, serviceDetails}, bodyJsonSchema);

    // Call the createInvoiceDetails service to store data
    const response = await OrderService.createInvoiceDetails(handymanId, booking_id, invoiceItems, serviceDetails);

    return res.status(response.status).json({'message':response.message, 'data':response.data});
  } catch (error) {
    if (error?.status) return res.status(error.status).json({'error':error.message});
    else if (error?.message) return res.status(500).json({'error':error.message});
    else return res.status(422).json({'error':error});
  }
};

module.exports = {createInvoiceDetailsAPI};
