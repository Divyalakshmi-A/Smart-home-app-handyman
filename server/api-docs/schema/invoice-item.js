const {InvoiceDetailsProps} = require('./invoice-detail');

const InvoiceItemProps = {
  'invoice_item_id':{
    'type':'integer',
    'autoIncrement':true,
    'primaryKey':true,
    'example':1
  },
  'invoice_id':InvoiceDetailsProps['invoice_id'],
  'item_name':{
    'type':'string',
    'required':true,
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
  }
};

const InvoiceItemSchema = {
  'InvoiceItem':{
    'type':'object',
    'properties':{
      ...InvoiceItemProps
    },
    'required':['invoice_id', 'item_name', 'unit_cost', 'quantity', 'total_cost']
  }
};

module.exports = {InvoiceItemSchema, InvoiceItemProps};
