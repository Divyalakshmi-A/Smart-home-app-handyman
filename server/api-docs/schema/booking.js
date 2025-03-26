const {AddressProps} = require('./address');
const {HandymanServicesProps} = require('./handyman-services');
const {UserInfoProps} = require('./user-info');

const BookingProps = {
  'booking_id':{
    'type':'integer',
    'required':true,
    'example':2
  },
  'user_id':UserInfoProps['user_id'],
  'service_id':HandymanServicesProps['service_id'],
  'address_line1':AddressProps['address_line1'],
  'address_line2':AddressProps['address_line2'],
  'address_state':AddressProps['state'],
  'address_city':AddressProps['city'],
  'first_name':UserInfoProps['first_name'],
  'last_name':UserInfoProps['last_name'],
  'country':{
    'type':'string',
    'required':true,
    'example':'USA'
  },
  'zip_code':{
    'type':'string',
    'required':true,
    'example':'77002'
  },
  'contact_number':UserInfoProps['contact_number'],
  'alternate_contact_number':UserInfoProps['alternate_number'],
  'service_date':{
    'type':'string',
    'format':'date',
    'required':true,
    'example':'2025-02-18'
  },
  'created_at':{
    'type':'string',
    'format':'date-time',
    'required':true,
    'example':'2025-02-11T06:15:05.477Z'
  },
  'comment':{
    'type':'string',
    'required':false,
    'nullable':true
  },
  'updated_at':{
    'type':'string',
    'format':'date-time',
    'required':true,
    'example':'2025-02-11T06:15:05.477Z'
  },
  'description':{
    'type':'string',
    'required':false,
    'nullable':true
  },
  'booking_status':{
    'type':'string',
    'required':true,
    'example':'Completed'
  },
  'service_name':{
    'type':'string',
    'required':true,
    'example':'Network & Connectivity'
  }
};
  
const BookingSchema = {
  'Booking':{
    'type':'object',
    'properties':{
      ...BookingProps
    },
    'required':[
      'booking_id',
      'user_id',
      'service_id',
      'address_line1',
      'address_state',
      'address_city',
      'first_name',
      'last_name',
      'country',
      'zip_code',
      'contact_number',
      'service_date',
      'created_at',
      'updated_at',
      'booking_status',
      'service_name'
    ]
  }
};
  
module.exports = {BookingSchema, BookingProps};
  