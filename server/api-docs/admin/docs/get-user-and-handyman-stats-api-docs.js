const {internalServerResponse, validationErrorResponse} = require('../../common-responses');

/**
 * API documentation for Get User and Handyman Statistics API
 */
const getUserAndHandymanStatsAPIDocs = {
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
            'monthlyUserDetails':{
              'type':'array',
              'items':{
                'type':'object',
                'properties':{
                  'month':{'type':'string', 'example':'May 2025'},
                  'customers':{'type':'integer', 'example':5},
                  'verifiedUsers':{'type':'integer', 'example':2},
                  'notVerifiedUsers':{'type':'integer', 'example':0}
                }
              }
            },
            'monthlyHandymanDetails':{
              'type':'array',
              'items':{
                'type':'object',
                'properties':{
                  'month':{'type':'string', 'example':'May 2025'},
                  'pendingHandyman':{'type':'integer', 'example':9},
                  'approvedHandyman':{'type':'integer', 'example':9},
                  'notVerifiedHandyman':{'type':'integer', 'example':7}
                }
              }
            },
            'approvedHandymanByType':{
              'type':'object',
              'properties':{
                'individual':{'type':'integer', 'example':5},
                'business':{'type':'integer', 'example':4}
              }
            }
          }
        }
      },
      '422':validationErrorResponse,
      '500':internalServerResponse
    }
  }
};

module.exports = {getUserAndHandymanStatsAPIDocs};