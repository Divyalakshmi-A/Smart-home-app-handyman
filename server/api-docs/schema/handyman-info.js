const HandymanInfoProps = {
  'handyman_id':{
    'type':'integer',
    'required':true,
    'example':1
  },
  'first_name':{
    'type':'string',
    'required':true,
    'example':'John'
  },
  'last_name':{
    'type':'string',
    'required':true,
    'example':'Doe'
  },
  'email_id':{
    'type':'string',
    'required':true,
    'format':'email',
    'example':'john.doe@example.com'
  },
  'password':{
    'type':'string',
    'required':true,
    'example':'securepassword123'
  },
  'contact_number':{
    'type':'string',
    'required':false,
    'example':'123-456-7890'
  },
  'alternate_contact_number':{
    'type':'string',
    'required':false,
    'example':'098-765-4321'
  },
  'is_verified':{
    'type':'boolean',
    'required':false,
    'example':false
  }
};

const HandymanInfoSchema = {
  'HandymanInfo':{
    'type':'object',
    'properties':{
      ...HandymanInfoProps
    },
    'required':['handyman_id', 'first_name', 'last_name', 'email_id', 'password']
  }
};

module.exports = {HandymanInfoSchema, HandymanInfoProps};