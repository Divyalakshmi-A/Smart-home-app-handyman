const model = require('../../models/db-connection');

const getAllCustomerReviews = async () => {
  try {

    // Initialize database models 
    const db = await model.initializeModels();

    // Fetch customer reviews with selected attributes
    const reviewDetails = await db.handymanServices.findOne({
      'attributes':['service_id'],
      'where':{'handyman_id':handyman_id},
      'include':[{
        'model':db.booking,
        'as':'bookings',
        'include':[{
          'model':db.user,
          'as':'user',
          'attributes':['first_name', 'last_name', 'profile_picture_path']
        },
        {
          'model':db.customerRating,
          'as':'customerRating',
          'attributes':['rating', 'review']
        }
        ]
      },
      {
        'model':db.serviceCategory,
        'as':'serviceCategory',
        'attributes':['category']
      }
      ]
    });

    if (!reviewDetails) throw {'status':400, 'message':'No customer reviews found'};

    const customerReviews = {
      'firstName':reviewDetails.bookings[0].user.first_name || null,
      'lastName':reviewDetails.bookings[0].user.last_name || null,
      'profilePicturePath':reviewDetails.bookings[0].user.profile_picture_path || null,
      'category':reviewDetails.serviceCategory.category || null,
      'rating':reviewDetails.bookings[0].customerRating.rating || null,
      'review':reviewDetails.bookings[0].customerRating.review || null
    };
    return customerReviews;
    
  } catch (error) {
    throw error;
  }
};

module.exports = {getAllCustomerReviews};