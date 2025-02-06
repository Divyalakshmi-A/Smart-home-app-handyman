const IdentityTypeProps = {
  'identity_type_id':{
    'type':'integer',
    'example':1
  },
  'identity_type':{
    'type':'string',
    'required':true,
    'minLength':3,
    'maxLength':255,
    'example':'Passport'
  }
};

const IdentityTypeSchema = {
  'IdentityType':{
    'type':'object',
    'properties':{
      ...IdentityTypeProps
    },
    'required':['identity_type']
  }
};

module.exports = {IdentityTypeProps, IdentityTypeSchema};