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
     * 'where': Filters the handyman based  on service ID and booking ID.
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
              'attributes':['invoice_id', 'amount', 'tax', 'due_date', 'total_amount', 'payment_status'],
              'include':[
                {
                  'model':db.paymentDetails,
                  'as':'paymentDetails',
                  'attributes':['payment_id', 'amount', 'payment_method', 'transaction_date', 'transaction_number']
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
   
    if (!BookingDetails || !BookingDetails.bookings?.length) {
      throw {'status':404, 'message':'Booking not found for this Handyman'};
    }

    /** 
   * Formats the  specific handyman  booking details into a structured object.
   * Includes handymanbooking details, addressDetails, invoice details, services, payment details, invoice_cost_breakdown, user_rating.
   */
    const specificBookingDetails = {
      'booking_id':BookingDetails.bookings[0].booking_id,
      'user_id':BookingDetails.bookings[0].user_id,
      'service_id':BookingDetails.bookings[0].service_id,
      'address_line1':BookingDetails.bookings[0].address_line1,
      'address_line2':BookingDetails.bookings[0].address_line2,
      'address_state':BookingDetails.bookings[0].address_state,
      'address_city':BookingDetails.bookings[0].address_city,
      'first_name':BookingDetails.bookings[0].first_name,
      'last_name':BookingDetails.bookings[0].last_name,
      'country':BookingDetails.bookings[0].country,
      'zip_code':BookingDetails.bookings[0].zip_code,
      'contact_number':BookingDetails.bookings[0].contact_number,
      'alternate_contact_number':BookingDetails.bookings[0].alternate_contact_number,
      'service_date':BookingDetails.bookings[0].service_date,
      'createdAt':BookingDetails.bookings[0].createdAt,
      'comment':BookingDetails.bookings[0].comment,
      'updatedAt':BookingDetails.bookings[0].updatedAt,
      'description':BookingDetails.bookings[0].description,
      'booking_status':BookingDetails.bookings[0].booking_status,
      'service_name':BookingDetails.bookings[0].service_name,

      'invoice_details':BookingDetails?.bookings[0]?.invoices && Object.keys(BookingDetails?.bookings[0]?.invoices).length > 0
        ? {
          'invoice_id':BookingDetails?.bookings[0]?.invoices?.invoice_id || null,
          'amount':BookingDetails?.bookings[0]?.invoices?.amount || null,
          'payment_status':BookingDetails?.bookings[0]?.invoices?.payment_status || null,
          'total_amount':BookingDetails?.bookings[0]?.invoices?.total_amount || null,
          'due_date':BookingDetails?.bookings[0]?.invoices?.due_date || null,
          'tax':BookingDetails?.bookings[0]?.invoices?.tax || null,

          'payment_details':BookingDetails?.bookings[0]?.invoices?.paymentDetails && Object.keys(BookingDetails.bookings[0].invoices.paymentDetails).length > 0
            ? {
              'payment_id':BookingDetails?.bookings[0]?.invoices?.paymentDetails?.payment_id || null,
              'amount':BookingDetails?.bookings[0]?.invoices?.paymentDetails?.amount || null,
              'payment_method':BookingDetails?.bookings[0]?.invoices?.paymentDetails?.payment_method || null,
              'transaction_date':BookingDetails?.bookings[0]?.invoices?.paymentDetails?.transaction_date || null,
              'transaction_number':BookingDetails?.bookings[0]?.invoices?.paymentDetails?.transaction_number || null
            }
            : null,
          'invoice_cost_breakdown':BookingDetails?.bookings[0]?.invoices?.costBreakdown?.length > 0
            ? BookingDetails.bookings[0].invoices.costBreakdown.map(cost => ({
              'description':cost.description,
              'amount':cost.amount
            }))
            : []
        }
        : null,
      'user_rating':BookingDetails?.bookings[0]?.rating?.map(userrating => ({
        'user_first_name':BookingDetails?.bookings[0]?.user?.first_name,
        'user_last_name':BookingDetails?.bookings[0]?.user?.last_name,
        'rating':userrating.rating,
        'review':userrating.review,
        'review_created_at':userrating.createdAt
      })) || []
    };

    return specificBookingDetails;
  } catch (error) {
    throw error;
  }
};

module.exports = {getSpecificBookingDetails};