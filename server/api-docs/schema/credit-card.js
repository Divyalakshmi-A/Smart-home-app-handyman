const {HandymanInfoProps} = require('./handyman-info');

const CreditCardDetailsProps = {
  'credit_card_id':{
    'type':'integer',
    'required':true,
    'example':1
  },
  'handyman_id':HandymanInfoProps['handyman_id'],
  'customer_id':{
    'type':'string',
    'required':true,
    'example':'cus_S4FCYogRDA3V6M'
  },
  'is_available':{
    'type':'boolean',
    'required':true,
    'example':false
  },
  'stripe_account_id':{
    'type':'string',
    'required':false,
    'example':'acct_1Pkd0QC87z2txC5e'
  },
  'stripe_onboarding_status':{
    'type':'string',
    'enum':['Enabled', 'Complete', 'Pending', 'Restricted', 'Restricted soon', 'Rejected'],
    'required':false,
    'example':'Pending'
  }
};

const CreditCardDetailsSchema = {
  'CreditCardDetails':{
    'type':'object',
    'properties':{
      ...CreditCardDetailsProps
    },
    'required':['credit_card_id', 'handyman_id']
  }
};

module.exports = {CreditCardDetailsSchema, CreditCardDetailsProps};