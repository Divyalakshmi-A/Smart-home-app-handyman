const {internalServerResponse, validationErrorResponse, unauthorizedErrorResponse} = require('../../common-responses');

/**
 * Forgot password validate OTP API swagger document
 */
const forgotPasswordAPIDocs = {
  'post':{
    'tags':['Common'],
    'summary':'Forgot password - Change Password',
    'description':'Forgot password - Change Password',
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
      },
      {
        'in':'body',
        'name':'body',
        'description':'Should have New Password and Confirm Password',
        'required':true,
        'schema':{
          'type':'object',
          'properties':{
            'newPassword':{
              'type':'string',
              'required':true,
              'example':'sample123'
            },
            'confirmPassword':{
              'type':'string',
              'required':true,
              'example':'sample123'
            } 
          }
        }
      }
    ],
    'responses':{
      '200':{
        'description':'Successful Response',
        'schema':{
          'type':'object',
          'properties':{
            'message':{
              'type':'string',
              'example':'Password updated successfully'
            }
          }
        }
      },
      '400':{
        'description':'400 Response',
        'schema':{
          'type':'object',
          'properties':{
            'error':{
              'type':'string',
              'example':'Password and confirm password are not same'
            }
          }
        }
      },
      '404':{
        'description':'handyman not found Response',
        'schema':{
          'type':'object',
          'properties':{
            'error':{
              'type':'string',
              'example':'handyman not found'
            }
          }
        }
      },
      '401':unauthorizedErrorResponse,
      '422':validationErrorResponse,
      '500':internalServerResponse
    }
  }
};

module.exports = {forgotPasswordAPIDocs};