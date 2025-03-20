const model = require('../../models/db-connection');

/**
 * Get specific handyman details including personal info, ratings, pricing, service area, working hours, certification, and customer reviews.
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
              'attributes':['first_name', 'last_name']
            },
            {
              'model':db.invoiceDetails,
              'as':'invoices',
              'attributes':['invoice_id', 'amount', 'tax', 'due_date', 'total_amount', 'payment_status', 'invoice_document', 'invoice_number', 'createdAt'],
              'include':[
                {
                  'model':db.paymentDetails,
                  'as':'paymentDetails',
                  'attributes':['payment_id', 'amount', 'payment_method', 'transaction_date', 'transaction_number', 'createdAt']
                },
                {
                  'model':db.invoiceCostBreakdown,
                  'as':'costBreakdown',
                  'attributes':['description', 'amount']
                }
              ]
            },
            {
              'model':db.customerRating,
              'as':'rating',
              'attributes':['rating', 'review', 'createdAt', 'updatedAt']
            }
          ]
        }
      ]
    });
   
    if (!BookingDetails) throw {'status':400, 'message':'Booking not found'};

    /**
     * Formats the  specific handyman  booking details into a structured object.
     * Includes handymanbooking details, addressDetails, invoice details, services, payment details, invoice_cost_breakdown, user_rating.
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
      'zip_code':bookingInfo.zip_code,
      'contact_number':bookingInfo.contact_number,
      'alternate_contact_number':bookingInfo.alternate_contact_number,
      'service_date':bookingInfo.service_date,
      'created_at':bookingInfo.createdAt,
      'comment':bookingInfo.comment,
      'updated_at':bookingInfo.updatedAt,
      'description':bookingInfo.description,
      'booking_status':bookingInfo.booking_status,
      'service_name':bookingInfo.service_name,

      'invoice_details':bookingInfo?.invoices && Object.keys(bookingInfo?.invoices).length > 0
        ? {
          'invoice_id':bookingInfo?.invoices?.invoice_id || null,
          'amount':bookingInfo?.invoices?.amount || null,
          'payment_status':bookingInfo?.invoices?.payment_status || null,
          'total_amount':bookingInfo?.invoices?.total_amount || null,
          'due_date':bookingInfo?.invoices?.due_date || null,
          'tax':bookingInfo?.invoices?.tax || null,
          'invoice_document':bookingInfo?.invoices?.invoice_document || null, 
          'invoice_number':bookingInfo?.invoices?.invoice_number || null, 
          'createdAt':bookingInfo?.invoices?.createdAt || null,

          'payment_details':bookingInfo?.invoices?.paymentDetails && Object.keys(bookingInfo.invoices.paymentDetails).length > 0
            ? {
              'payment_id':bookingInfo?.invoices?.paymentDetails?.payment_id || null,
              'amount':bookingInfo?.invoices?.paymentDetails?.amount || null,
              'payment_method':bookingInfo?.invoices?.paymentDetails?.payment_method || null,
              'transaction_date':bookingInfo?.invoices?.paymentDetails?.transaction_date || null,
              'transaction_number':bookingInfo?.invoices?.paymentDetails?.transaction_number || null,
              'createdAt':bookingInfo?.invoices?.paymentDetails?.createdAt || null
            }
            : null,
          'invoice_items':bookingInfo?.invoices?.costBreakdown?.length > 0
            ? bookingInfo.invoices.costBreakdown.map(invoiceItem => ({
              'description':invoiceItem.description,
              'amount':invoiceItem.amount
            }))
            : []
        }
        : null,
      'user_rating':bookingInfo?.rating?.map(userRating => ({
        'first_name':bookingInfo?.user?.first_name,
        'last_name':bookingInfo?.user?.last_name,
        'rating':userRating.rating,
        'review':userRating.review,
        'review_created_at':userRating.createdAt
      })) || []
    };

    return specificBookingDetails;
  } catch (error) {
    throw error;
  }
};

module.exports = {getSpecificBookingDetails};