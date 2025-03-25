const ajvMethod = require('../../services/common/ajv-validation');
const OrderService = require('../../services/user/create-order');

const schema = {
  'type':'object',
  'properties':{
    'LineItems':{
      'type':'array',
      'minItems':1,
      'items':{
        'type':'object',
        'properties':{
          'item-type':{'type':'string', 'minLength':2},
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
  'required':['LineItems', 'Duration', 'dueDate'],
  'additionalProperties':false
};

const createOrderAPI = async (req, res) => {
  try {
    // Validate request body
    ajvMethod.ajvValidation(req.body, schema);

    // Extract user ID from token
    const userId = req.user?.user_id;


    // Call service to store data
    const result = await OrderService.createOrder(userId, req.body);

    return res.status(result.status).json({'message':result.message, 'data':result.data});
  } catch (error) {
    console.error('Error in createOrderAPI:', error);
    return res.status(error.status || 500).json({'error':error.message || 'Internal Server Error'});
  }
};

module.exports = {createOrderAPI};
