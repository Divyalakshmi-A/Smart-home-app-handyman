const IdentityTypeProps = {
  'identity_type_id':{
    'type':'integer',
    'required':true,
    'example':1
  },
  'identity_type':{
    'type':'string',
    'required':true,
    'example':'Passport'
  }
};

const IdentityTypeSchema = {
  'IdentityType':{
    'type':'object',
    'properties':{
      ...IdentityTypeProps
    },
    'required':['identity_type_id', 'identity_type']
  }
};

module.exports = {IdentityTypeSchema, IdentityTypeProps};
