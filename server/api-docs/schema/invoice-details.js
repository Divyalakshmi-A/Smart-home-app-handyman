const {BookingProps} = require('../schema/booking');

const InvoiceDetailsProps = {
  'invoice_id':{'type':'integer', 'example':2},
  'booking_id':BookingProps['booking_id'],
  'duration':{'type':'number', 'example':2.5},
  'tax':{'type':'number', 'example':15, 'nullable':true},
  'total_amount':{'type':'number', 'example':165},
  'price_per_hour':{'type':'number', 'example':60},
  'payment_status':{'type':'string', 'enum':['Pending', 'Paid', 'Confirmed'], 'example':'Pending'},
  'invoice_document':{'type':'string', 'example':''},
  'createdAt':{
    'type':'string',
    'format':'date-time',
    'example':'2023-01-15T12:00:00Z'
  },
  'updatedAt':{
    'type':'string',
    'format':'date-time',
    'example':'2023-01-15T12:00:00Z'
  }

};

const InvoiceDetailsSchema = {
  'InvoiceDetails':{
    'type':'object',
    'properties':{
      ...InvoiceDetailsProps
    },
    'required':['invoice_id', 'booking_id', 'duration', 'total_amount', 'due_date', 'price_per_hour', 'payment_status']
  }
};

module.exports = {InvoiceDetailsSchema, InvoiceDetailsProps};
