const ajvMethod = require('../../services/common/ajv-validation');
const OrderService = require('../../services/handyman/create-invoice-details');

const bodyJsonSchema = {
  'type':'object',
  'required':['Duration'], 
  'properties':{
    'LineItems':{
      'type':'array',
      'minItems':1,
      'items':{
        'type':'object',
        'properties':{
          'item-type':{'type':'string', 'minLength':1}, 
          'Quantity':{'type':'integer', 'minimum':1},
          'price':{'type':'number', 'minimum':0}
        },
        'required':['item-type', 'Quantity', 'price']
      }
    },
    'Duration':{
      'type':'object',
      'properties':{
        'duration':{'type':'integer', 'minimum':1},
        'price':{'type':'number', 'minimum':0}
      },
      'required':['duration', 'price'] 
    },
    'dueDate':{'type':'string', 'format':'date'} 
  },
  'additionalProperties':false
};

const createInvoiceDetailsAPI = async (req, res) => {
  try {
    // Extract user ID from token
    const handymanId = req.handyman?.handyman_id;
    const {LineItems, Duration, dueDate} = req.body;

    // Validate request body
    ajvMethod.ajvValidation(req.body, bodyJsonSchema);

    // Call service to store data
    const response = await OrderService.createInvoiceDetails(handymanId, LineItems, Duration, dueDate);

    return res.status(response.status).json({'message':response.message, 'data':response.data});
  } catch (error) {
    if (error?.status) return res.status(error.status).json({'error':error.message});
    else if (error?.message) return res.status(500).json({'error':error.message});
    else return res.status(422).json({'error':error});

  }
};

module.exports = {createInvoiceDetailsAPI};
