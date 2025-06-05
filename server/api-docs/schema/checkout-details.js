const {UserInfoProps} = require('./user-info');

const CheckoutDetailsProps = {
  'checkout_id':{'type':'integer', 'required':true, 'example':1},
  'user_id':UserInfoProps['user_id'],
  'saleor_checkout_id':{'type':'string', 'required':false, 'example':'VXNlcjozMTE='},
  'stripe_payment_intent_id':{'type':'string', 'example':'pi_34567dfg345678'},
  'saleor_variant_id':{'type':'string', 'required':false, 'example':'UVXQVXNlcjozMTE='},
  'combo_id':{'type':'integer', 'required':false, 'example':1},
  'saleor_order_id':{'type':'string', 'required':false, 'example':'T3JkZXI6YWJlMWIwMjgtYTk4ZS00ODNlLWE3ZDQtYmFhMzdjNzE4NGVh'},
  'payment_status':{'type':'string', 'enum':['Pending', 'Paid'], 'example':'Pending'},
  'type':{'type':'string', 'enum':['Combo', 'Cart', 'Product'], 'example':'Product', 'description':'Type of item for which the payment intents get created'}
};

const CheckoutDetailsSchema = {
  'CheckoutDetails':{
    'type':'object',
    'properties':{
      ...CheckoutDetailsProps
    },
    'required':['checkout_id', 'payment_status', 'user_id', 'stripe_payment_intent_id', 'type']
  }
};

module.exports = {CheckoutDetailsProps, CheckoutDetailsSchema};