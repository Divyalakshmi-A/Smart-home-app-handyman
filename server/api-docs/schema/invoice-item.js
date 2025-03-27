<<<<<<< HEAD
const {InvoiceDetailsProps} = require('./invoice-detail');
=======
const {InvoiceDetailsProps} = require('./invoice-details');
>>>>>>> 7b8067fc1ec4cdc61c99dea4f36d6718beae05f3

const InvoiceItemProps = {
  'invoice_item_id':{
    'type':'integer',
<<<<<<< HEAD
    'autoIncrement':true,
    'primaryKey':true,
=======
>>>>>>> 7b8067fc1ec4cdc61c99dea4f36d6718beae05f3
    'example':1
  },
  'invoice_id':InvoiceDetailsProps['invoice_id'],
  'item_name':{
    'type':'string',
    'required':true,
<<<<<<< HEAD
    'example':'Laptop Repair'
  },
  'unit_cost':{
    'type':'decimal',
    'precision':10,
    'scale':2,
    'required':true,
    'validate':{'min':0},
    'example':50.00
  },
  'quantity':{
    'type':'integer',
    'required':true,
    'validate':{'min':1},
    'example':2
  },
  'total_cost':{
    'type':'decimal',
    'precision':10,
    'scale':2,
    'required':true,
    'example':100.00
=======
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
>>>>>>> 7b8067fc1ec4cdc61c99dea4f36d6718beae05f3
  }
};

const InvoiceItemSchema = {
  'InvoiceItem':{
    'type':'object',
    'properties':{
      ...InvoiceItemProps
    },
<<<<<<< HEAD
    'required':['invoice_id', 'item_name', 'unit_cost', 'quantity', 'total_cost']
  }
};

module.exports = {InvoiceItemSchema, InvoiceItemProps};
=======
    'required':['invoice_item_id', 'invoice_id', 'item_name', 'unit_cost', 'quantity', 'total_cost']
  }
};

module.exports = {InvoiceItemProps, InvoiceItemSchema};
>>>>>>> 7b8067fc1ec4cdc61c99dea4f36d6718beae05f3
