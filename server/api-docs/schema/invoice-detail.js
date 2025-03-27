const InvoiceDetailsProps = {
  'invoice_id':{
    'type':'integer',
    'autoIncrement':true,
    'primaryKey':true
  },
  'booking_id':{
    'type':'integer',
    'required':true,
    'example':2001
  },
  'duration':{
    'type':'decimal',
    'required':true,
    'example':2.5
  },
  'tax':{
    'type':'decimal',
    'required':false,
    'example':5.00
  },
  'total_amount':{
    'type':'decimal',
    'required':true,
    'example':100.00
  },
  'due_date':{
    'type':'string',
    'format':'date',
    'required':true,
    'example':'2025-04-01'
  },
  'price_per_hour':{
    'type':'decimal',
    'required':true,
    'example':40.00
  },
  'payment_status':{
    'type':'string',
    'enum':['Pending', 'Paid', 'Confirmed'],
    'required':true,
    'default':'Pending',
    'example':'Pending'
  },
  'invoice_document':{
    'type':'string',
    'required':false,
    'example':'/uploads/invoices/invoice_2001.pdf'
  }
};

const InvoiceDetailsSchema = {
  'InvoiceDetails':{
    'type':'object',
    'properties':{
      ...InvoiceDetailsProps
    },
    'required':['booking_id', 'duration', 'total_amount', 'due_date', 'price_per_hour', 'payment_status']
  }
};

module.exports = {InvoiceDetailsSchema, InvoiceDetailsProps};
