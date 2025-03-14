const {HandymanInfoProps} = require('./handyman-info');

const HandymanInsuranceProps = {
  'insurance_id':{
    'type':'integer',
    'required':true,
    'example':1
  },
  'handyman_id':{
    'type':HandymanInfoProps['handyman_id'].type,
    'required':true,
    'example':HandymanInfoProps['handyman_id'].example
  },
  'insurance_type_id':{
    'type':'integer',
    'required':true,
    'example':1
  },
  'policy_number':{
    'type':'string',
    'required':true,
    'example':'POL1234566'
  },
  'liability_proof_path':{
    'type':'string',
    'example':'/uploads/insurance/certificate.jpg'
  },
  'issued_date':{
    'type':'string',
    'format':'date',
    'required':true,
    'example':'2023-01-15'
  },
  'expiry_date':{
    'type':'string',
    'format':'date',
    'required':true,
    'example':'2030-01-15'
  },
  'is_verified':{
    'type':'boolean',
    'example':true
  },
  'comment':{
    'type':'string',
    'required':true
  }
};

const HandymanInsuranceSchema = {
  'HandymanInsurance':{  
    'type':'object',
    'properties':{
      ...HandymanInsuranceProps
    },
    'required':['insurance_id', 'handyman_id', 'insurance_type_id', 'policy_number', 'issued_date', 'expiry_date', 'is_verified', 'comment']
  }
};

module.exports = {HandymanInsuranceSchema, HandymanInsuranceProps};
