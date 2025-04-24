const {internalServerResponse, validationErrorResponse} = require('../../common-responses');

/**
 * Change password API Swagger Documentation
 */
const changePasswordAPIDocs = {
  'patch':{
    'tags':['Handyman'],
    'summary':'Update the handyman password',
    'description':'Updates the handyman password with the new password',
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
        'description':'Contains New password, old password and confirm password',
        'required':true,
        'schema':{
          'type':'object',
          'properties':{
            'oldPassword':{
              'type':'string',
              'required':true,
              'example':'welcome123'
            },
            'newPassword':{
              'type':'string',
              'required':true,
              'example':'Password123'
            },
            'confirmPassword':{
              'type':'string',
              'required':true,
              'example':'Password123'
            }
          }
        }
      }
    ],
    'responses':{
      '200':{
        'description':'When the handyman password updated with the new password Successfully',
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
      '401':{
        'description':'When the New Password and Old Password are same || When the Old password and the password in the Database are different || When the new password and the confirm passwords are different',
        'schema':{
          'type':'object',
          'properties':{
            'error':{
              'type':'string',
              'example':'New password cannot be the same as the old password || Enter the Correct Old Password || New password and Confirm Password should be same'
            }
          }
        }
      },
      '422':validationErrorResponse,
      '500':internalServerResponse
    }
  }
};

module.exports = {changePasswordAPIDocs};