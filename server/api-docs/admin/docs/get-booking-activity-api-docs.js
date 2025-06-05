const {internalServerResponse} = require('../../common-responses');

/**
 * API documentation for Payment Method and Booking Status Statistics
 */
const getBookingActivityStatsAPIDocs = {
  'get':{
    'tags':['Admin'],
    'summary':'Get payment method and booking status statistics.',
    'description':'Fetches statistics for payment methods used in the last three months and booking status counts for the current month.',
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
      }
    ],
    'responses':{
      '200':{
        'description':'Returns payment method and booking status statistics.',
        'schema':{
          'type':'object',
          'properties':{
            'paymentMethodStatsForLastThreeMonth':{
              'type':'array',
              'items':{
                'type':'object',
                'properties':{
                  'month':{'type':'string', 'example':'May 2025'},
                  'IN_APP':{'type':'integer', 'example':6},
                  'IN_HAND':{'type':'integer', 'example':0}
                }
              }
            },
            'bookingStatusStatsForCurrentMonth':{
              'type':'array',
              'items':{
                'type':'object',
                'properties':{
                  'status':{'type':'string', 'example':'Accepted'},
                  'count':{'type':'integer', 'example':5}
                }
              }
            }
          }
        }
      },
      '500':internalServerResponse
    }
  }
};

module.exports = {getBookingActivityStatsAPIDocs};