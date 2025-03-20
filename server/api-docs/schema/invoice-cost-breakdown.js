const {InvoiceDetailsProps} = require('../schema/invoice-details');

const InvoiceCostBreakdownProps = {
  'cost_breakdown_id':{'type':'integer', 'example':1},
  'invoice_id':{
    'type':InvoiceDetailsProps['invoice_id'].type,
    'required':InvoiceDetailsProps['invoice_id'].required,
    'example':InvoiceDetailsProps['invoice_id'].example
  },
  'desciption':{
    'type':'string',
    'required':true,
    'example':'material charge'
  },
  'amount':{
    'type':'string', 
    'example':'200'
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

const InvoiceCostBreakdownSchema = {
  'InvoiceCostBreakdown':{
    'type':'object',
    'properties':{
      ...InvoiceCostBreakdownProps
    },
    'required':['cost_breakdown_id', 'invoice_id', 'desciption', 'amount', 'created_at', 'updated_at']
  }
};

module.exports = {InvoiceCostBreakdownProps, InvoiceCostBreakdownSchema};