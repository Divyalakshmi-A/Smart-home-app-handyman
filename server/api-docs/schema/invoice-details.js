const InvoiceDetailsProps = {
  'invoice_id':{'type':'integer', 'example':2},
  'amount':{'type':'string', 'example':'150'},
  'payment_status':{'type':'string', 'example':'Pending'},
  'total_amount':{'type':'string', 'example':'165'},
  'invoice_number':{'type':'string', 'example':'INV-2025001'},
  'invoice_document':{'type':'string', 'example':''},
  'due_date':{'type':'string', 'nullable':true},
  'tax':{'type':'string', 'example':'15'}
};

const InvoiceDetailsSchema = {
  'InvoiceDetails':{
    'type':'object',
    'properties':{
      ...InvoiceDetailsProps
    },
    'required':['invoice_id', 'amount', 'payment_status', 'total_amount', 'tax', 'invoice_number', 'invoice_document']
  }
};

module.exports = {InvoiceDetailsSchema, InvoiceDetailsProps};
  
