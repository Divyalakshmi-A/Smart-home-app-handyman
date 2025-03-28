const {InvoiceDetailsProps} = require('./invoice-details');

const InvoiceItemProps = {
  'invoice_item_id':{
    'type':'integer',
    'example':1
  },
  'invoice_id':InvoiceDetailsProps['invoice_id'],
  'item_name':{
    'type':'string',
    'required':true,
    'example':'service charge'
  },
  'unit_cost':{
    'type':'number',
    'example':100.00
  },
  'quantity':{
    'type':'integer',
    'example':2
  },
  'total_cost':{
    'type':'number',
    'example':200.00
  },
  'created_at':{
    'type':'string',
    'format':'date-time',
    'example':'2025-01-01T00:00:00Z'
  },
  'updated_at':{
    'type':'string',
    'format':'date-time',
    'example':'2025-01-02T00:00:00Z'
  }
};

const InvoiceItemSchema = {
  'InvoiceItem':{
    'type':'object',
    'properties':{
      ...InvoiceItemProps
    },
    'required':['invoice_item_id', 'invoice_id', 'item_name', 'unit_cost', 'quantity', 'total_cost']
  }
};

module.exports = {InvoiceItemProps, InvoiceItemSchema};
