const {internalServerResponse, validationErrorResponse} = require('../../common-responses');

/**
 * Get All Customer Reviews API Swagger Document
 */
const getAllCustomerReviewsAPIDocs = {
  'get':{
    'tags':['Handyman'],
    'summary':'Get All Customer Reviews',
    'description':'Fetches all customer reviews for a specific handyman.',
    'produces':['application/json'],
    'parameters':[
      {
        'name':'Authorization',
        'in':'header',
        'required':true,
        'description':'Bearer token for authorization',
        'schema':{
          'type':'String',
          'example':'Bearer <token>'
        }
      }
    ],
    'responses':{
      '200':{
        'description':'Successful Response',
        'schema':{
          'type':'object',
          'properties':{
            'customerReviews':{
              'type':'array',
              'items':{
                'type':'object',
                'properties':{
                  'first_name':{
                    'type':'string',
                    'example':'John',
                    'description':'First name of the user who provided the review.'
                  },
                  'last_name':{
                    'type':'string',
                    'example':'Doe',
                    'description':'Last name of the user who provided the review.'
                  },
                  'profile_picture_path':{
                    'type':'string',
                    'example':'/images/profile.jpg',
                    'description':'Profile picture path of the user.'
                  },
                  'rating':{
                    'type':'integer',
                    'example':5,
                    'description':'Rating given by the customer.'
                  },
                  'review':{
                    'type':'string',
                    'example':'Great service!',
                    'description':'Customer review text.'
                  }
                }
              }
            }
          }
        }
      },
      '404':{
        'description':'There is no customer review for the handyman.',
        'schema':{
          'type':'object',
          'properties':{
            'error':{
              'type':'string',
              'example':'No customer reviews found'
            }
          }
        }
      },
      '500':internalServerResponse,
      '422':validationErrorResponse
    }
  }
};

module.exports = {getAllCustomerReviewsAPIDocs};
