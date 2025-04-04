const {PriceQuoteProps} = require('./price-quotes');

const HandymanQuotesProps = {
  'quote_response_id':{
    'type':'integer',
    'required':true,
    'example':1
  },
  'quote_id':PriceQuoteProps['quote_id'],
  'handyman_id':PriceQuoteProps['handyman_id'],
  'status':{
    'type':'string',
    'required':true,
    'enum':['Pending', 'Quoted', 'Accepted', 'Rejected', 'Expired', 'Cancelled'],
    'example':'Quoted'
  },
  'duration':{
    'type':'number',
    'required':true,
    'example':5.5
  },
  'price_per_hour':{
    'type':'number',
    'required':true,
    'example':150.00
  },
  'total_cost':{
    'type':'number',
    'required':true,
    'example':825.00
  },
  'tax':{
    'type':'number',
    'required':false,
    'example':75.00
  },
  'valid_until':{
    'type':'string',
    'format':'date',
    'required':true,
    'example':'2025-12-31'
  },
  'description':{
    'type':'string',
    'required':false,
    'example':'Service cost including materials and labor'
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

const HandymanQuotesSchema = {
  'HandymanQuotes':{
    'type':'object',
    'properties':{
      ...HandymanQuotesProps
    },
    'required':['quote_response_id', 'quote_id', 'handyman_id', 'status', 'duration', 'price_per_hour', 'total_cost', 'valid_until']
  }
};

module.exports = {HandymanQuotesProps, HandymanQuotesSchema};
