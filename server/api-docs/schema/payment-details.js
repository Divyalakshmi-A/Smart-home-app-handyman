const {InvoiceDetailsProps} = require('./invoice-details');
const PaymentDetailsProps = {
  'invoice_id':InvoiceDetailsProps['invoice_id'],
  'payment_id':{'type':'integer', 'example':2},
  'amount':{'type':'string', 'example':'200'},
  'payment_method':{'type':'string', 'example':'paypal'},
  'transaction_date':{'type':'string', 'format':'date', 'example':'2025-02-12'},
  'transaction_number':{'type':'string', 'example':'189320166'},
  'created_at':{'type':'string', 'format':'date-time', 'example':'2025-01-01T00:00:00Z'},
  'updated_at':{'type':'string', 'format':'date-time', 'example':'2025-01-02T00:00:00Z'}
};

const PaymentDetailsSchema = {
  'PaymentDetails':{
    'type':'object',
    'properties':{
      ...PaymentDetailsProps
    },
    'required':['payment_id', 'amount', 'payment_method', 'transaction_date', 'transaction_number']
  }
};

module.exports = {PaymentDetailsSchema, PaymentDetailsProps};