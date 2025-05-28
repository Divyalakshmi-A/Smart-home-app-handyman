const {internalServerResponse, validationErrorResponse} = require('../../common-responses');

/**
 * API documentation for Get User and Handyman Statistics API
 */
const getUserHandymanStatsAPIDocs = {
  'get':{
    'tags':['Admin'],
    'summary':'Get user and handyman statistics.',
    'description':'Fetches user and handyman statistics, including monthly registrations, approval statuses, and total counts.',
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
        'description':'Returns user and handyman statistics.',
        'schema':{
          'type':'object',
          'properties':{
            'totalNumberOfUsers':{
              'type':'object',
              'properties':{
                'monthlyUserRegistrations':{
                  'type':'array',
                  'items':{
                    'type':'object',
                    'properties':{
                      'count':{'type':'integer'},
                      'month':{'type':'string'}
                    }
                  }
                },
                'totalUsers':{'type':'integer'},
                'verifiedUsers':{'type':'integer'},
                'notVerifiedUsers':{'type':'integer'},
                'customers':{'type':'integer'}
              }
            },
            'totalNumberOfHandyman':{
              'type':'object',
              'properties':{
                'monthlyHandymanRegistrations':{
                  'type':'array',
                  'items':{
                    'type':'object',
                    'properties':{
                      'count':{'type':'integer'},
                      'month':{'type':'string'}
                    }
                  }
                },
                'totalHandyman':{'type':'integer'},
                'pendingHandyman':{'type':'integer'},
                'approvedHandyman':{'type':'integer'},
                'notVerifiedHandyman':{'type':'integer'}
              }
            },
            'approvedHandymanByType':{
              'type':'object',
              'properties':{
                'individual':{'type':'integer'},
                'business':{'type':'integer'}
              }
            }
          }
        }
      },
      '400':{
        'description':'Invalid query parameters',
        'schema':{
          'type':'object',
          'properties':{
            'error':{
              'type':'string',
              'example':'Invalid request parameters.'
            }
          }
        }
      },
      '422':validationErrorResponse,
      '500':internalServerResponse
    }
  }
};

module.exports = {getUserHandymanStatsAPIDocs};