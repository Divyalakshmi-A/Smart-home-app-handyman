const {BookingProps} =require('../schema/handyman-booking');

const CustomerRatingProps = {
  'rating_id':{
    'type':'string',
    'required':true,
    'example':'RAT1234567'
  },
  'rating':{
    'type':'number',
    'required':true,
    'example':4.5
  },
  'review':{
    'type':'string',
    'required':true,
    'example':'Great service!'
  },
  'created_at':{
    'type':'string',
    'format':'date-time',
    'required':true,
    'example':'2023-01-15T10:00:00Z'
  },
  'updated_at':{
    'type':'string',
    'format':'date-time',
    'required':true,
    'example':'2023-01-16T10:00:00Z'
  },
  'booking_id':{
    'type':BookingProps['booking_id'].type,
    'required':BookingProps['booking_id'].required,
    'example':BookingProps['booking_id'].example
  }
};

const CustomerRatingSchema = {
  'CustomerRating':{
    'type':'object',
    'properties':{
      ...CustomerRatingProps
    },
    'required':['rating_id', 'rating', 'review', 'created_at', 'updated_at', 'booking_id']
  }
};

module.exports = {CustomerRatingProps, CustomerRatingSchema};