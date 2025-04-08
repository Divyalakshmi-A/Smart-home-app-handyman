const ajvMethod = require('../../services/common/ajv-validation');
const handyman = require('../../services/handyman/create-price-quote');

const bodyJsonSchema = {
  'type':'object',
  'required':[
    'quote_id',
    'quoteDetails'
  ],
  'additionalProperties':false,
  'properties':{
    'quote_id':{
      'title':'Quote ID',
      'type':'string',
      'pattern':'^[0-9]+$',
      'examples':['1']
    },
    'quoteItems':{
      'title':'quoteItems',
      'type':'array',
      'items':{
        'title':'Items',
        'type':'object',
        'required':[
          'item_name',
          'unit_cost'
        ],
        'additionalProperties':false,
        'properties':{
          'item_name':{
            'title':'Item_name',
            'type':'string',
            'default':'',
            'minLength':3,
            'maxLength':255,
            'pattern':'^[a-zA-Z0-9 $&()\\-_.#,]+$',
            'examples':['battery !']
          },
          'unit_cost':{
            'title':'Unitcost',
            'type':'string',
            'pattern':'^(?!0(\\.00?)?$)(0|[1-9]\\d{0,3})(\\.\\d{1,2})?$',
            'examples':['1.23', '23.45', '245.5', '2345.90', '9999.99']
          },
          'quantity':{
            'title':'Quantity',
            'type':'integer',
            'default':1,
            'examples':[12],
            'minimum':1
          }
        }
      }
    },
    'quoteDetails':{
      'title':'quoteDetails',
      'type':'object',
      'required':[
        'duration',
        'price_per_hour',
        'valid_until'
      ],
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
        },
        'valid_until':{
          'title':'Due_date',
          'type':'string',
          'format':'date',
          'default':'',
          'pattern':'^\\d{4}-\\d{2}-\\d{2}$',
          'examples':[
            '2025-12-29'
          ]
        },
        'description':{
          'title':'Description',
          'type':'string',
          'minLength':3,
          'maxLength':255,
          'pattern':'^[A-Za-z0-9\\s.,$!?\'"()-]+$',
          'examples':['The total cost for the service is $250, including materials.']
        }
      }
    }
  }
};

/**
 * Create price quote details based on quote_id
 * 
 * @param {Request} req - HTTP request
 * @param {Response} res - HTTP response
 * @returns {Response<JSON>} Response message
 */
const createPriceQuoteDetailsAPI = async (req, res) => {
  try {
    // Extract the handyman ID from the request object
    const handymanId = req.handyman?.handyman_id;

    // Extract quote_id from request parameters
    const {quote_id} = req.params;
    
    // Extract quote details and items from the request body
    const {quoteItems, quoteDetails} = req.body;

    // Validate request data using AJV schema validation
    ajvMethod.ajvValidation({...req.body, quote_id}, bodyJsonSchema);

    // Call the service function to create quote details
    const response = await handyman.createQuoteDetails(handymanId, quote_id, quoteItems, quoteDetails);

    // Send a successful response with status, message, and data
    return res.status(response.status).json({'message':response.message});
  } catch (error) {
    if (error?.status) return res.status(error.status).json({'error':error.message});
    else if (error?.message) return res.status(500).json({'error':error.message});
    else return res.status(422).json({'error':error});
  }
};

module.exports={createPriceQuoteDetailsAPI};