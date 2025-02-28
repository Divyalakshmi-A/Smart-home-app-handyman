const model = require('../../models/db-connection');

const getAllCustomerReviews = async () => {
  try {
    // Initialize database models 
    const db = await model.initializeModels();

    // Fetch customer reviews with selected attributes
    const response = await db.handymanServices.findOne({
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

    return {'customerReviews':response};
  } catch (error) {
    throw error;
  }
};

module.exports = {getAllCustomerReviews};