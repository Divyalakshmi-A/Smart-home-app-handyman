const {HandymanInfoProps} = require('./handyman-info');
const {IdentityTypeProps} =require('./identity-type');

const HandymanIdentityProps = {
  'handymanIdentity_id':{
    'type':'integer',
    'required':true,
    'example':1
  },
  'handyman_id':{
    'type':HandymanInfoProps['handyman_id'].type,
    'required':HandymanInfoProps['handyman_id'].required,
    'example':HandymanInfoProps['handyman_id'].example
  },
  'identity_number':{
    'type':'string',
    'required':true,
    'example':'A1234567'
  },
  'identity_type_id':{
    'type':IdentityTypeProps['identity_type_id'].type,
    'required':IdentityTypeProps['identity_type_id'].required,
    'example':IdentityTypeProps['identity_type_id'].example
  },
  'issued_date':{
    'type':'string',
    'format':'date',
    'required':false,
    'example':'2023-01-15'
  },
  'expiry_date':{
    'type':'string',
    'format':'date',
    'required':false,
    'example':'2030-01-15'
  },
  'file_path':{
    'type':'string',
    'required':true,
    'example':'/uploads/identity/A1234567.pdf'
  }
};

const HandymanIdentitySchema = {
  'HandymanIdentity':{
    'type':'object',
    'properties':{
      ...HandymanIdentityProps
    },
    'required':['handymanIdentity_id', 'handyman_id', 'identity_number', 'identity_type_id', 'file_path']
  }
};

module.exports = {HandymanIdentitySchema, HandymanIdentityProps};
