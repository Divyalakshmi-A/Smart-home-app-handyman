const {Sequelize} = require('sequelize');

const model = require('../../models/db-connection');

/**
 * Get specific handyman details including  Bookings, invoice_details, payment_details, invoice_item and user_rating
 * @param {number} booking_id - ID of the service.
 * @param {number} handyman_id - ID of the handyman.
 * @returns {object} - A structured object containing an specific Hanyman booking information
 */
const getSpecificBookingDetails = async (booking_id, handyman_id) => {
  try {
    const db = await model.initializeModels();

    /**
     * Query to retrieve handyman specific booking details.
     * 'where': Filters the handyman based  on  booking ID.
     * 'attributes': Selects specific fields to fetch.
     * 'include': Fetches related data from associated tables.
     * 'as': Aliases are used for proper reference to associated tables.
     * 'Sequelize.literal': Uses a subquery to count unread messages sent by a user.
     */
    const BookingDetails = await db.handymanServices.findOne({
      'attributes':['service_id', 'handyman_id', 'category_id', 'is_active'],
      'where':{handyman_id},
      'include':[
        {
          'model':db.booking,
          'as':'bookings',
          'attributes':[
            'booking_id', 'user_id', 'service_id', 'address_line1', 'address_line2',
            'address_state', 'address_city', 'first_name', 'last_name',
            'country', 'zip_code', 'contact_number', 'alternate_contact_number',
            'service_date', 'createdAt', 'comment', 'updatedAt', 'description',
            'booking_status', 'service_name'
          ],
          'where':{booking_id},
          'include':[
            {
              'model':db.user,
              'as':'user',
              'attributes':['first_name', 'last_name', 'email_id']
            },
            {
              'model':db.invoiceDetails,
              'as':'invoices',
              'attributes':['invoice_id', 'duration', 'tax', 'total_amount', 'price_per_hour', 'payment_status', 'invoice_document', 'createdAt', 'updatedAt'],
              'include':[
                {
                  'model':db.paymentDetails,
                  'as':'paymentDetails',
                  'attributes':['payment_id', 'amount', 'payment_method', 'transaction_date', 'transaction_number', 'createdAt', 'updatedAt']
                },
                {
                  'model':db.invoiceItem,
                  'as':'invoiceItem',
                  'attributes':['invoice_item_id', 'item_name', 'unit_cost', 'quantity', 'total_cost']
                }
              ]
            },
            {
              'model':db.customerRating,
              'as':'rating',
              'attributes':['rating', 'review', 'createdAt', 'updatedAt']
            },
            {
              'model':db.chat,
              'as':'chat',
              'attributes':['chat_id', 'createdAt', 'updatedAt'],
              'include':[
                {
                  'model':db.message,
                  'as':'message',
                  'where':{'sender_type':'user', 'read_status':'Unread'},
                  'attributes':[
                    [
                      Sequelize.literal(`(
                        SELECT COUNT(*) 
                        FROM "message" AS m
                        WHERE m.chat_id = "bookings->chat"."chat_id"
                        AND m.sender_type = 'user'
                        AND m.read_status = 'Unread'
                      )`),
                      'count'
                    ]
                  ]
                }
              ]
            }
          ]
        }
      ]
    });
    
    if (!BookingDetails) throw {'status':400, 'message':'Booking not found'};

    /**
     * Formats the  specific handyman  booking details into a structured object.
     * Includes handymanbooking details, invoice details, payment details, invoice_item, user_rating.
     */
    const bookingInfo = BookingDetails.bookings[0];
    const specificBookingDetails = {
      'booking_id':bookingInfo.booking_id,
      'user_id':bookingInfo.user_id,
      'service_id':bookingInfo.service_id,
      'address_line1':bookingInfo.address_line1,
      'address_line2':bookingInfo.address_line2,
      'address_state':bookingInfo.address_state,
      'address_city':bookingInfo.address_city,
      'first_name':bookingInfo.first_name,
      'last_name':bookingInfo.last_name,
      'country':bookingInfo.country,
      'zip_code':parseInt(bookingInfo.zip_code),
      'contact_number':bookingInfo.contact_number,
      'alternate_contact_number':bookingInfo.alternate_contact_number,
      'service_date':bookingInfo.service_date,
      'created_at':bookingInfo.createdAt,
      'comment':bookingInfo.comment,
      'updated_at':bookingInfo.updatedAt,
      'description':bookingInfo.description,
      'booking_status':bookingInfo.booking_status,
      'service_name':bookingInfo.service_name,
      'email_id':bookingInfo?.user?.email_id,
      'invoice_details':bookingInfo?.invoices && Object.keys(bookingInfo?.invoices).length > 0
        ? {
          'invoice_id':bookingInfo?.invoices?.invoice_id || null,
          'duration':bookingInfo?.invoices?.duration || null,
          'tax':parseInt(bookingInfo?.invoices?.tax )|| 0,
          'total_amount':parseInt(bookingInfo?.invoices?.total_amount) || 0,
          'price_per_hour':parseInt(bookingInfo?.invoices?.price_per_hour)|| 0,
          'payment_status':bookingInfo?.invoices?.payment_status || null,
          'invoice_document':bookingInfo?.invoices?.invoice_document || null,
          'created_at':bookingInfo?.invoices?.createdAt || null,
          'updated_at':bookingInfo?.invoices?.updatedAt || null,

          'payment_details':bookingInfo?.invoices?.paymentDetails && Object.keys(bookingInfo.invoices.paymentDetails).length > 0
            ? {
              'payment_id':bookingInfo?.invoices?.paymentDetails?.payment_id || null,
              'amount':parseInt(bookingInfo?.invoices?.paymentDetails?.amount) || 0,
              'payment_method':bookingInfo?.invoices?.paymentDetails?.payment_method || null,
              'transaction_date':bookingInfo?.invoices?.paymentDetails?.transaction_date || null,
              'transaction_number':bookingInfo?.invoices?.paymentDetails?.transaction_number || null,
              'created_at':bookingInfo?.invoices?.paymentDetails?.createdAt || null,
              'updated_at':bookingInfo?.invoices?.paymentDetails?.updatedAt || null
            }
            : null,
          'invoice_items':bookingInfo?.invoices?.invoiceItem?.length > 0
            ? bookingInfo.invoices.invoiceItem.map(invoiceItem => ({
              'invoice_item_id':invoiceItem.invoice_item_id,
              'item_name':invoiceItem.item_name,
              'unit_cost':parseInt(invoiceItem.unit_cost),
              'quantity':invoiceItem.quantity,
              'total_cost':parseInt(invoiceItem.total_cost)
            }))
            : []
        }
        : null,
      'user_rating':bookingInfo?.rating?.map(userRating => ({
        'first_name':bookingInfo?.user?.first_name,
        'last_name':bookingInfo?.user?.last_name,
        'rating':parseInt(userRating.rating),
        'review':userRating.review,
        'review_created_at':userRating.createdAt,
        'review_updated_at':userRating.updatedAt
      })) || [],
      'chat':bookingInfo?.chat?.length > 0
        ? {
          'chat_id':bookingInfo.chat[0]?.chat_id || null,
          'count':parseInt(bookingInfo.chat[0]?.message?.[0]?.dataValues?.count) || 0,
          'created_at':bookingInfo.chat[0]?.createdAt || null,
          'updated_at':bookingInfo.chat[0]?.updatedAt || null
        }
        : null
    };

    return specificBookingDetails;
  } catch (error) {
    throw error;
  }
};

module.exports = {getSpecificBookingDetails};