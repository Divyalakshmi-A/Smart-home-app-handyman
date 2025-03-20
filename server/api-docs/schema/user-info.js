const UserInfoProps = {
  'user_id':{'type':'integer', 'example':1},
  'saleor_user_id':{'type':'integer', 'example':12345},
  'first_name':{'type':'string', 'example':'John'},
  'last_name':{'type':'string', 'example':'Doe'},
  'email_id':{'type':'string', 'example':'john.doe@example.com'},
  'password':{'type':'string', 'example':'password123'},
  'contact_number':{'type':'string', 'example':'+1234567890'},
  'alternate_number':{'type':'string', 'example':'+0987654321'},
  'is_verified':{'type':'boolean', 'example':true},
  'created_at':{'type':'string', 'format':'date-time', 'example':'2025-01-01T00:00:00Z'},
  'updated_at':{'type':'string', 'format':'date-time', 'example':'2025-01-02T00:00:00Z'},
  'fcm_id':{'type':'string', 'example':'fcm1234567890'}
};

const UserInfoSchema = {
  'UserInfo':{
    'type':'object',
    'properties':{
      ...UserInfoProps
    },
    'required':['user_id', 'saleor_user_id', 'first_name', 'last_name', 'email_id', 'password', 'contact_number', 'alternate_contact_number', 'is_verified', 'created_at', 'updated_at', 'fcm_id']
  }
};

module.exports = {UserInfoProps, UserInfoSchema};