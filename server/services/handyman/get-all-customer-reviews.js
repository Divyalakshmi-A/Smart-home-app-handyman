const model = require('../../models/db-connection');

const getAllCustomerReviews = async (handyman_id) => {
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
        'required':false,
        'include':[{
          'model':db.user,
          'as':'user',
          'attributes':['first_name', 'last_name'],
          'required':false
        },
        {
          'model':db.customerRating,
          'as':'rating',
          'attributes':['rating', 'review'],
          'required':false
        }
        ]
      },
      {
        'model':db.serviceCategory,
        'as':'serviceCategory',
        'attributes':['category'],
        'required':false
      }
      ]
    });

    if (!reviewDetails) throw {'status':404, 'message':'No customer reviews found'};

    const customerReviews = {
      'Reviews':{
        'firstName':reviewDetails.bookings[0].user.first_name || null,
        'lastName':reviewDetails.bookings[0].user.last_name || null,
        'category':reviewDetails.serviceCategory.category || null,
        'rating':reviewDetails.bookings[0].rating?.[0].rating || null,
        'review':reviewDetails.bookings[0].rating?.[0].review || null
      }
    };
    return customerReviews;
    
  } catch (error) {
    throw error;
  }
};

module.exports = {getAllCustomerReviews};