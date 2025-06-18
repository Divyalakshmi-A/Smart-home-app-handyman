const {internalServerResponse} = require('../../common-responses');

/**
 * Delete handyman account API Swagger Documentation
 */
const deleteAccountAPIDocs = {
  'patch':{
    'tags':['Handyman'],
    'summary':'Delete handyman account',
    'description':'Marks the specified handyman as inactive if there is no active bookings.',
    'produces':['application/json'],
    'consumes':['application/json'],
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
        'description':'Account has been deleted.',
        'schema':{
          'type':'object',
          'properties':{
            'message':{
              'type':'string',
              'example':'Your account has been deleted successfully.'
            }
          }
        }
      },
      '400':{
        'description':'400 Error response',
        'schema':{
          'type':'object',
          'properties':{
            'error':{
              'type':'string',
              'example':'Kindly complete or cancel your active booking before proceeding with account deletion.'
            }
          }
        }
      },
      '500':internalServerResponse
    }
  }
};

module.exports = {deleteAccountAPIDocs};