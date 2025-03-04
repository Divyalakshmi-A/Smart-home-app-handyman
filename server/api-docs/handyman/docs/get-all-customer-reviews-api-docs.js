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
          'type':'string',
          'example':'Bearer <token>'
        }
      },
      {
        'name':'handyman_id',
        'in':'query',
        'required':true,
        'description':'ID of the handyman whose reviews are being fetched',
        'schema':{
          'type':'integer',
          'example':123
        }
      }
    ],
    'responses':{
      '200':{
        'description':'Successful Response',
        'schema':{
          'type':'object',
          'properties':{
            'Reviews':{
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
                  'service_id':{
                    'type':'integer',
                    'example':456,
                    'description':'ID of the service the handyman provided.'
                  },
                  'category':{
                    'type':'string',
                    'example':'Plumbing',
                    'description':'Category of the service provided.'
                  },
                  'rating_id':{
                    'type':'integer',
                    'example':1,
                    'description':'ID of the rating given by the customer.'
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
        'description':'There are no customer reviews for the handyman.',
        'schema':{
          'type':'object',
          'properties':{
            'status':{
              'type':'integer',
              'example':404
            },
            'message':{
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
