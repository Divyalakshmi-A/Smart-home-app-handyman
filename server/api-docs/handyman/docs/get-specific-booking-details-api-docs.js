const {internalServerResponse, validationErrorResponse} = require('../../common-responses');
const {BookingProps} = require('../../schema/booking');
const {InvoiceDetailsProps} = require('../../schema/invoice-details');
const {PaymentDetailsProps} = require('../../schema/payment-details');
const {InvoiceItemProps} =require('../../schema/invoice-item');
const {CustomerRatingProps} =require('../../schema/customer-rating');
const {UserInfoProps} =require('../../schema/user-info');
const {ChatProps} = require('../../schema/chat');

/**
 * Get Specific booking details for Handyman  swagger document
 */
const getSpecificBookingDetailsAPIDocs = {
  'get':{
    'tags':['Handyman'],
    'summary':'Get specific booking details of handyman',
    'description':'Fetches detailed information of handyman specific booking',
    'produces':['application/json'],
    'parameters':[
      {
        'name':'Authorization',
        'in':'header',
        'required':true,
        'description':'Bearer token for authorization',
        'schema':{
          'type':'string',
          'example':'Bearer <token>'
        }
      },
      {
        'in':'path',
        'name':'booking_id',
        'required':true,
        'description':'Booking id of handyman',
        'schema':{
          'type':'number',
          'example':'2'
        }
      }
    ],
    'responses':{
      '200':{
        'description':'Successful Response',
        'schema':{
          'type':'object',
          'properties':{
            'booking_id':BookingProps.booking_id,
            'user_id':BookingProps.user_id,
            'service_id':BookingProps.service_id,
            'address_line1':BookingProps.address_line1,
            'address_line2':BookingProps.address_line2,
            'address_state':BookingProps.address_state,
            'address_city':BookingProps.address_city,
            'first_name':BookingProps.first_name,    
            'last_name':BookingProps.last_name,
            'country':BookingProps.country,
            'zip_code':BookingProps.zip_code,
            'contact_number':BookingProps.contact_number,
            'alternate_contact_number':BookingProps.alternate_contact_number,
            'service_date':BookingProps.service_date,
            'created_at':BookingProps.createdAt,
            'comment':BookingProps.comment,
            'updated_at':BookingProps.updatedAt,
            'description':BookingProps.description,
            'booking_status':BookingProps.booking_status,
            'service_name':BookingProps.service_name,
            'title':BookingProps.title,
            'land_mark':BookingProps.land_mark,
            'email_id':UserInfoProps.email_id,
            'invoice_details':{
              'type':'object',
              'properties':{
                'invoice_id':InvoiceDetailsProps.invoice_id,
                'booking_id':InvoiceDetailsProps.booking_id,
                'duration':InvoiceDetailsProps.duration,
                'tax':InvoiceDetailsProps.tax,
                'total_amount':InvoiceDetailsProps.total_amount,
                'created_at':InvoiceDetailsProps.createdAt,
                'updated_at':InvoiceDetailsProps.updatedAt,
                'price_per_hour':InvoiceDetailsProps.price_per_hour,
                'payment_status':InvoiceDetailsProps.payment_status,
                'invoice_document':InvoiceDetailsProps.invoice_document
              },
              'payment_details':{
                'type':'object',
                'properties':{
                  'payment_id':PaymentDetailsProps.payment_id,
                  'amount':PaymentDetailsProps.amount,
                  'payment_method':PaymentDetailsProps.payment_method,
                  'transaction_date':PaymentDetailsProps.transaction_date,
                  'transaction_number':PaymentDetailsProps.transaction_number,
                  'updated_at':PaymentDetailsProps.updatedAt,
                  'created_at':PaymentDetailsProps.createdAt
                }
              },
              'invoice_items':{
                'type':'array',
                'items':{
                  'type':'object',
                  'properties':{
                    'invoice_item_id':InvoiceItemProps.invoice_item_id,
                    'invoice_id':InvoiceItemProps.invoice_id,
                    'item_name':InvoiceItemProps.item_name,
                    'unit_cost':InvoiceItemProps.unit_cost,
                    'quantity':InvoiceItemProps.quantity,
                    'total_cost':InvoiceItemProps.total_cost,
                    'created_at':InvoiceItemProps.createdAt,
                    'updated_at':InvoiceItemProps.updatedAt
                  }
                }
              }
            },
            'user_rating':{
              'type':'array',
              'items':{
                'type':'object',
                'properties':{
                  'first_name':UserInfoProps.first_name,
                  'last_name':UserInfoProps.last_name,
                  'rating':CustomerRatingProps.rating,
                  'review':CustomerRatingProps.review,
                  'review_created_at':CustomerRatingProps.createdAt
                }
              }
            },
            'chat':{
              'type':'object',
              'properties':{
                'chat_id':ChatProps.chat_id,
                'count':{'type':'integer', 'example':2},
                'created_at':ChatProps.createdAt,
                'updated_at':ChatProps.updatedAt
              }
            }
          }
        },
        '500':internalServerResponse,
        '422':validationErrorResponse,
        '400':{
          'description':'Not found',
          'schema':{
            'type':'object',
            'properties':{
              'error':{
                'type':'string',
                'example':'Booking details not found'
              }
            }
          }
        }
      }
    }
  }
};

module.exports = {getSpecificBookingDetailsAPIDocs};