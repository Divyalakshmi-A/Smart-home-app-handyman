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
                'monthlyUserDetails':{
                  'type':'array',
                  'items':{
                    'type':'object',
                    'properties':{
                      'month':{'type':'string', 'example':'May 2025'},
                      'customers':{'type':'integer', 'example':4},
                      'verifiedUsers':{'type':'integer', 'example':3},
                      'notVerifiedUsers':{'type':'integer', 'example':2}
                    }
                  }
                }
              }
            },
            'totalNumberOfHandyman':{
              'type':'object',
              'properties':{
                'monthlyHandymanDetails':{
                  'type':'array',
                  'items':{
                    'type':'object',
                    'properties':{
                      'month':{'type':'string', 'example':'May 2025'},
                      'pendingHandyman':{'type':'integer', 'example':6},
                      'approvedHandyman':{'type':'integer', 'example':5},
                      'notVerifiedHandyman':{'type':'integer', 'example':2}
                    }
                  }
                }
              }
            },
            'approvedHandymanByType':{
              'type':'object',
              'properties':{
                'individual':{'type':'integer', 'example':5},
                'business':{'type':'integer', 'example':6}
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