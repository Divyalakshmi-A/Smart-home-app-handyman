const {HandymanQuotesProps} = require('./handyman-quote');

const HandymanQuoteItemProps = {
  'item_id':{
    'type':'integer',
    'required':true,
    'example':1
  },
  'quote_response_id':HandymanQuotesProps['quote_response_id'],
  'item_name':{
    'type':'string',
    'required':true,
    'example':'Tool rental'
  },
  'unit_cost':{
    'type':'number',
    'required':true,
    'example':25.00
  },
  'quantity':{
    'type':'integer',
    'required':true,
    'example':2
  },
  'total_cost':{
    'type':'number',
    'required':true,
    'example':50.00
  },
  'created_at':{
    'type':'string',
    'format':'date-time',
    'required':true,
    'example':'2025-04-03T10:00:00Z'
  },
  'updated_at':{
    'type':'string',
    'format':'date-time',
    'required':true,
    'example':'2025-04-03T12:00:00Z'
  }
};

const HandymanQuoteItemSchema = {
  'HandymanQuoteItem':{
    'type':'object',
    'properties':{
      ...HandymanQuoteItemProps
    },
    'required':['quote_response_id', 'item_name', 'unit_cost', 'quantity', 'total_cost']
  }
};

module.exports = {HandymanQuoteItemProps, HandymanQuoteItemSchema};
