const {internalServerResponse, validationErrorResponse} = require('../../common-responses');

/**
 * Get Dashboard Details API Swagger Documentation
 */
const getDashboardDetailsAPIDocs = {
  'get':{
    'tags':['Handyman'],
    'summary':'Get Dashboard Details',
    'description':'Fetches the dashboard details for a handyman, including total active services, completed bookings, upcoming bookings, earnings, revenue, and average rating.',
    'produces':['application/json'],
    'parameters':[
      {
        'in':'header',
        'name':'Authorization',
        'required':true,
        'description':'Bearer token for authentication',
        'schema':{
          'type':'string',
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
            'total_active_services':{
              'type':'string',
              'example':'5'
            },
            'total_completed_bookings':{
              'type':'string',
              'example':'4'
            },
            'total_upcoming_bookings':{
              'type':'string',
              'example':'1'
            },
            'today_earnings':{
              'type':'number',
              'example':0
            },
            'monthly_revenue':{
              'type':'number',
              'example':330
            },
            'rating_average':{
              'type':'number',
              'example':3
            }
          }
        }
      },
      '422':validationErrorResponse,
      '500':internalServerResponse
    }
  }
};

module.exports = {getDashboardDetailsAPIDocs};