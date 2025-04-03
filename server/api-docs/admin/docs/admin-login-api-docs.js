const {internalServerResponse, validationErrorResponse} = require('../../common-responses');

const adminLoginAPIDocs = {
  'post':{
    'tags':['Admin'],
    'description':'Admin login API',
    'summary':'Admin login with email Id and password',
    'produces':['application/json'],
    'consumes':['application/json'],
    'parameters':[
      {
        'in':'body',
        'name':'body',
        'description':'Admin credentials',
        'required':true,
        'schema':{
          'type':'object',
          'properties':{
            'email_Id':{
              'type':'string',
              'example':'bhoopeshkumar.t@kaaviansys.com'
            },
            'password':{
              'type':'string',
              'example':'Password123'
            }
          },
          'required':['email', 'password']
        }
      }
    ],
    'responses':{
      '200':{
        'description':'Admin login successful',
        'schema':{
          'type':'object',
          'properties':{
            'message':{
              'type':'string',
              'example':'Successfully logged In.'
            },
            'token':{
              'type':'string',
              'example':'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiJVU0VSMDA2Iiwicm9sZSI6InVzZXIiLCJ1c2VyVmVyaWZpY2F0aW9uU3RhdHVzIjoiVmVyaWZpZWQiLCJpYXQiOjE2OTEwMzg5ODJ9.8c0mWkp2orBxmH4ggXzf3efEPSYWsMxpJloTIKD0vTo',
              'required':true
            }
          }
        }
      },
      '404':{
        'description':'Admin not found',
        'schema':{
          'type':'object',
          'properties':{
            'message':{
              'type':'string',
              'example':'Admin not found, please enter valid email and password'
            }
          }
        }
      },
      '401':{
        'description':'Invalid Password',
        'schema':{
          'type':'object',
          'properties':{
            'message':{
              'type':'string',
              'example':'Invalid password.'
            }
          }
        }
      },
      '500':internalServerResponse,
      '422':validationErrorResponse
    }
  }
};

module.exports = {adminLoginAPIDocs};