const {internalServerResponse, validationErrorResponse} = require('../../common-responses');

/**
 * Forgot password validate OTP API swagger document
 */
const validateOtpAPIDocs = {
  'post':{
    'tags':['Common'],
    'summary':'Forgot password validate OTP',
    'description':'Forgot password validate otp',
    'produces':['application/json'],
    'consumes':['application/json'],
    'parameters':[
      {
        'in':'body',
        'name':'body',
        'description':'Should have token, otp',
        'required':true,
        'schema':{
          'type':'object',
          'properties':{
            'token':{
              'type':'string',
              'required':true,
              'example':'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiJVU0VSMDAxIiwidXNlclZlcmlmaWNhdGlvblN0YXR1cyI6IlZlcmlmaWVkIiwib3RwIjoiJDJhJDA2JFhXZmlRTkVOZXZSTU5EZzFncGFsMHVwRGd5TjlzOElUWnVlQlVvSmhqYzNaL3pGUGtMRHJtIiwiaWF0IjoxNjkyMjQ1MDU4fQ.Lycvm-wJx2xN2W-1rYWiaKD3OFyIs9wx3wYeOSS9FK8'
            },
            'otp':{
              'type':'number',
              'required':true,
              'example':'1234'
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
              'example':'OTP verification successful'
            },
            'token':{
              'type':'string',
              'example':'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyX2lkIjozNywiZW1haWxfaWQiOiJ0aGFuZ2FsYWtza'
            }
          }
        }
      },
      '400':{
        'description':'400 Response',
        'schema':{
          'type':'object',
          'properties':{
            'message':{
              'type':'string',
              'example':'Please enter the correct OTP.'
            }
          }
        }
      },
      '422':validationErrorResponse,
      '500':internalServerResponse
    }
  }
};

module.exports = {validateOtpAPIDocs};