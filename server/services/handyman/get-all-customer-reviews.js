const model = require('../../models/db-connection');

/**
 * Get all customer reviews for a specific handyman.
 * @param {number} handyman_id - The ID of the handyman whose customer reviews are to be fetched.
 * @returns {object} An array of customer reviews for the specified handyman.
 */
const getAllCustomerReviews = async (handyman_id) => {
  try {
    // Initialize database models 
    const db = await model.initializeModels();

    /**
     * Query to retrieve all customer reviews for a specific handyman.,
     * 'attributes': Fetches specific fields from the table.
     * 'include': Fetches related data from associated tables.
     * 'as': Aliases are used to properly reference the associated tables.
     * The resulting data is formatted into a structured object.
     * Review details includes service_id, first name, last name, category, rating_id, rating, review, createdAt and updatedAt
     */
    const reviewDetails = await db.handymanServices.findAll({
      'attributes':['service_id'],
      'where':{'handyman_id':handyman_id},
      'include':[
        {
          'model':db.booking,
          'as':'bookings',
          'where':{'booking_status':'Completed'},
          'required':true,
          'include':[
            {
              'model':db.user,
              'as':'user',
              'attributes':['first_name', 'last_name'],
              'required':true
            },
            {
              'model':db.customerRating,
              'as':'rating',
              'attributes':['rating', 'review', 'rating_id', 'createdAt', 'updatedAt'],
              'required':true
            }
          ]
        },
        {
          'model':db.serviceCategory,
          'as':'serviceCategory',
          'attributes':['category'],
          'required':true
        }
      ]
    });

    /** 
      * Array to store  customer reviews details
      * Includes customer review details like service_id, first name, last name, category, rating_id, rating, review, createdAt and updatedAt
     */
    const customerReviews = reviewDetails?.length > 0
      ? reviewDetails.flatMap(service => service.bookings.map(booking => ({
        'first_name':booking.user?.first_name || null,
        'last_name':booking.user?.last_name || null,
        'service_id':service.service_id || null,
        'category':service.serviceCategory?.category || null,
        'rating_id':booking.rating?.[0]?.rating_id || null,
        'rating':booking.rating?.[0]?.rating ? parseFloat(booking.rating?.[0]?.rating)  : null,
        'review':booking.rating?.[0]?.review || null,
        'createdAt':booking.rating?.[0]?.createdAt || null,
        'updatedAt':booking.rating?.[0]?.updatedAt || null
      }))
      )
      : [];
  

    return {'reviews':customerReviews};

  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error retrieving customer reviews', error);
    throw error;
  }
};

module.exports = {getAllCustomerReviews};
