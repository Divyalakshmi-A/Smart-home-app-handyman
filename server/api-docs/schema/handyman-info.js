const HandymanInfoProps = {
  'handyman_id':{
    'type':'integer',
    'required':true,
    'example':8001
  },
  'first_name':{
    'type':'string',
    'required':false,
    'minLength':3,
    'maxLength':255,
    'example':'John'
  },
  'last_name':{
    'type':'string',
    'required':false,
    'minLength':1,
    'maxLength':255,
    'example':'Doe'
  },
  'email_id':{
    'type':'string',
    'format':'email',
    'required':true,
    'example':'john.doe@example.com'
  },
  'password':{
    'type':'string',
    'required':true,
    'minLength':8,
    'maxLength':255,
    'example':'SecurePass123'
  },
  'contact_number':{
    'type':'string',
    'required':true,
    'example':'+1 555-1234'
  },
  'alternate_contact_number':{
    'type':'string',
    'required':false,
    'example':'+1 555-5678'
  },
  'is_verified':{
    'type':'boolean',
    'required':true,
    'example':false
  },
  'status':{
    'type':'string',
    'enum':['Pending', 'Approved', 'Rejected', 'Reviewed'],
    'required':true,
    'example':'Pending'
  },
  'comment':{
    'type':'string',
    'required':false,
    'example':'Pending review'
  },
  'profile_picture_path':{
    'type':'string',
    'required':false,
    'example':'/handyman/profile_pictures/user123.jpg'
  },
  'year_of_experience':{
    'type':'integer',
    'required':true,
    'example':5
  },
  'about_me':{
    'type':'string',
    'required':true,
    'example':'Experienced handyman with expertise in plumbing and electrical work.'
  },
  'fcm_id':{
    'type':'string',
    'required':false,
    'example':'some-fcm-token'
  },
  'type':{
    'type':'string',
    'enum':['Individual', 'Business'],
    'required':true,
    'example':'Individual'
  },
  'is_background_check':{
    'type':'boolean',
    'required':true,
    'example':false
  },
  'business_name':{
    'type':'string',
    'required':false,
    'example':'Doe Handyman Services'
  },
  'business_type':{
    'type':'string',
    'enum':['LLC', 'Sole proprietorship', 'S-CORP', 'C-CORP'],
    'required':false,
    'example':'LLC'
  },
  'referral_code':{
    'type':'string',
    'required':false,
    'example':'REF12345'
  },
  'is_active':{
    'type':'boolean',
    'required':true,
    'example':true
  }
};

const HandymanInfoSchema = {
  'HandymanInfo':{
    'type':'object',
    'properties':{
      ...HandymanInfoProps
    },
    'required':['handyman_id', 'email_id', 'password', 'contact_number', 'is_verified', 'status', 'year_of_experience', 'about_me', 'type', 'is_background_check', 'is_active']
  }
};

module.exports = {HandymanInfoSchema, HandymanInfoProps};