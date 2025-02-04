const {internalServerResponse, validationErrorResponse} = require('../../common-responses');

/**
 * Email verification API swagger document
 */
const emailVerificationAPIDocs = {
  'post':{
    'tags':['Common'],
    'summary':'Email verification',
    'description':'Verify the emailId given by handyman while registration',
    'produces':['application/json'],
    'consumes':['application/json'],
    'parameters':[
      {
        'in':'body',
        'name':'body',
        'description':'Handyman Token and OTP',
        'schema':{
          'type':'object',
          'properties':{
            'token':{
              'type':'string',
              'required':true,
              'example':'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiJVU0VSMDA3Iiwicm9sZSI6InVzZXIiLCJ1c2VyVmVyaWZpY2F0aW9uU3RhdHVzIjoiTm90IHZlcmlmaWVkIiwib3RwIjoiJDJhJDA2JG1OanZ1OTI0Ynhmc3BjY0hLZk9Odi5hNmthYjIwelozVVhiWlkyTzdGRUx4WXladW84V2l1IiwiaWF0IjoxNjgzMTA0NDU0fQ.5K80Rv2zQuZvn8AdB0Tbn0bzeOClZx7-0q6ImLhHdP0'
            },
            'otp':{
              'type':'number',
              'required':true,
              'example':'2564'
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
              'example':'Email id verified successfully'
            },
            'token':{
              'type':'string',
              'required':true,
              'example':'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiJVU0VSMDA3Iiwicm9sZSI6InVzZXIiLCJ1c2VyVmVyaWZpY2F0aW9uU3RhdHVzIjoiTm90IHZlcmlmaWVkIiwib3RwIjoiJDJhJDA2JG1OanZ1OTI0Ynhmc3BjY0hLZk9Odi5hNmthYjIwelozVVhiWlkyTzdGRUx4WXladW84V2l1IiwiaWF0IjoxNjgzMTA0NDU0fQ.5K80Rv2zQuZvn8AdB0Tbn0bzeOClZx7-0q6ImLhHdP0'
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

module.exports = {
  emailVerificationAPIDocs
};
