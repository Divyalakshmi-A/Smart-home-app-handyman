const {internalServerResponse} = require('../../common-responses');
const {HandymanInfoProps} = require('../../schema/handyman-info');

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
            'first_name':HandymanInfoProps.first_name,
            'last_name':HandymanInfoProps.last_name,
            'business_name':HandymanInfoProps.business_name,
            'business_type':HandymanInfoProps.business_type,
            'active_services':{
              'type':'number',
              'example':'5'
            },
            'total_bookings':{
              'type':'number',
              'example':'10'
            },
            'total_revenue':{
              'type':'number',
              'example':330
            },
            'completed_bookings':{
              'type':'number',
              'example':'4'
            },
            'upcoming_bookings':{
              'type':'number',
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
            },
            'review_count':{
              'type':'number',
              'example':4
            }
          }
        }
      },
      '500':internalServerResponse
    }
  }
};

module.exports = {getDashboardDetailsAPIDocs};