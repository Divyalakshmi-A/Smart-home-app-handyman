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
  'card_id':{
    'type':'string',
    'required':true,
    'example':'card_1RA6hhC87z2txC5eE0rnvM4i'
  }
};

const CreditCardDetailsSchema = {
  'CreditCardDetails':{
    'type':'object',
    'properties':{
      ...CreditCardDetailsProps
    },
    'required':['credit_card_id', 'handyman_id', 'customer_id', 'card_id']
  }
};

module.exports = {CreditCardDetailsSchema, CreditCardDetailsProps};