const {internalServerResponse, validationErrorResponse} = require('../../common-responses');

/**
 * Send OTP API swagger document
 */
const sendOtpAPIDocs = {
  'post':{
    'tags':['Common'],
    'summary':'Send OTP through mail',
    'description':'Send OTP for email verification and forgot password through mail',
    'produces':['application/json'],
    'consumes':['application/json'],
    'parameters':[
      {
        'in':'body',
        'name':'body',
        'description':'token and template (forgot password || verify email)',
        'schema':{
          'type':'object',
          'properties':{
            'token':{
              'type':'string',
              'required':true,
              'example':'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiJVU0VSMDA1Iiwicm9sZSI6InVzZXIiLCJ1c2VyVmVyaWZpY2F0aW9uU3RhdHVzIjoiVmVyaWZpZWQiLCJpYXQiOjE2OTI2Nzk2MDZ9.MsL5G2gYvwqyhbr5hJva41QfHvIw2Ci67yXleB31pxw'
            },
            'template':{
              'type':'string',
              'require':true,
              'enum':['forgot password', 'verify email']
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
              'example':'OTP sent successfully'
            },
            'token':{
              'type':'string',
              'example':'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiJVU0VSMDA1IiwidXNlclZlcmlmaWNhdGlvblN0YXR1cyI6IlZlcmlmaWVkIiwib3RwIjoiJDJhJDA2JGJRTXBhMHh0Z3JyWlVjaXdEYnp4MS5uVlEuZ0U4Wnd3SnZBZm9VMTNtVzlPUEJ5Qm92eUx5IiwiaWF0IjoxNjkyNjgyMjIwfQ.T1tuPCsKckX-Pr2TcUrJTC8V1btrXYxmIlo991YZEGc',
              'required':true
            }
          }
        }
      },
      '500':internalServerResponse,
      '422':validationErrorResponse
    }
  }
};

module.exports = {
  sendOtpAPIDocs
};