const model = require('../../models/db-connection');

/**
 * Get specific handyman details including personal info, ratings, pricing, service area, working hours, certification, and customer reviews.
 * @param {number} booking_id - ID of the service.
 * @param {object} userDetails - The current user details.
 * @returns {object} - A structured booking details object.
 */
const getSpecificBookingDetails = async (booking_id, userDetails) => {
  try {
    // Initialize database models
    const db = await model.initializeModels();

    /**
     * Query to retrieve specific booking details,
     * 'attributes': Fetches specific feilds from the table.
     * 'include': Fetches related data from associated tables.
     * 'as': Aliases are used to properly reference the associated tables.
     * The resulting data is formatted into a structured object.
     * Booking details includes address, service date, handyman details,customer ratings, invoice details and payment details.
     */ 
    const BookingDetails = await db.booking.findOne({
      'attributes':[
        'booking_id', 'user_id', 'service_id', 'address_line1', 'address_line2', 'address_state', 'address_city', 'first_name',  'last_name',
        'country', 'zip_code', 'contact_number', 'alternate_contact_number', 'service_date', 'createdAt', 'comment', 'updatedAt', 'description', 'booking_status',
        'service_name', 'booking_status'
      ],
      'where':{booking_id},
      'include':[
        {
          'model':db.customerRating,
          'as':'rating',
          'attributes':['rating', 'review', 'createdAt']
        },
        {
          'model':db.invoiceDetails,
          'as':'invoices',
          'attributes':['total_amount', 'payment_status'],
          'include':[
            {
              'model':db.paymentDetails,
              'as':'paymentDetails',
              'attributes':['payment_method', 'transaction_number']
            },
            {
              'model':db.invoiceCostBreakdown,
              'as':'costBreakdown',
              'attributes':['description', 'amount']
            }
          ]
        }
      ]
          
    });

    if (!BookingDetails) throw {'status':404, 'message':'Booking not found.'};

    /** 
      * Object to store specific booking details
      * Includes customer details such as first name, last name, and contact number
      * Contains booking information such as address, service date, and user comments
      * Stores payment-related details including status, amount, and transaction info
      * Captures timestamps for when the service was booked and last updated
      * Includes user information (first and last name) who booked the service
      * Stores handyman ratings and reviews
     */
    const specificBookingDetails = {
      'booking_id':BookingDetails?.booking_id || null,
      'user_id':BookingDetails?.user_id || null,
      'service_id':BookingDetails?.service_id || null,
      'address_line1':BookingDetails?.address_line1 || null,
      'address_line2':BookingDetails?.address_line2 || null,
      'address_state':BookingDetails?.address_state || null,
      'address_city':BookingDetails?.address_city || null,
      'first_name':BookingDetails?.first_name || null,
      'last_name':BookingDetails?.last_name || null,
      'country':BookingDetails?.country || null,
      'zip_code':BookingDetails?.zip_code || null,
      'contact_number':BookingDetails?.contact_number || null,
      'alternate_contact_number':BookingDetails?.alternate_contact_number || null,
      'service_date':BookingDetails?.service_date || null,
      'createdAt':BookingDetails?.createdAt || null,
      'comment':BookingDetails?.comment || null,
      'updatedAt':BookingDetails?.updatedAt || null,
      'description':BookingDetails?.description || null,
      'booking_status':BookingDetails?.booking_status || null,
      'service_name':BookingDetails?.service_name || null,
      
      // Payment Details
      'payment_status':BookingDetails?.invoices?.payment_status || null,
      'total_amount':BookingDetails?.invoices?.total_amount || null,
      'payment_method':BookingDetails?.invoices?.paymentDetails?.payment_method || null,
      'transaction_number':BookingDetails?.invoices?.paymentDetails?.transaction_number || null,
      
      // Use `.map()` for multiple descriptions and amounts
      'invoice_cost_breakdown':BookingDetails?.invoices?.costBreakdown?.length > 0
        ? BookingDetails.invoices.costBreakdown.map(cost => ({
          'description':cost.description || null,
          'amount':cost.amount || null
        }))
        : [],    
        
      // User ratings and reviews
      'user_rating':BookingDetails?.rating?.length > 0 
        ? BookingDetails.rating.map(userrating => ({
          'user_first_name':userDetails?.first_name || null,  
          'user_last_name':userDetails?.last_name || null,
          'rating':userrating.rating,
          'review':userrating.review,
          'review_created_at':userrating.createdAt     
        }))
        : []
    };
    
    
    return specificBookingDetails;
  } catch (error) {
    throw error;
  }
};

module.exports = {getSpecificBookingDetails};
