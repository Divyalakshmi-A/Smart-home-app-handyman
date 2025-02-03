const {internalServerResponse} = require('../../common-responses');
const {HandymanInfoProps} = require('../../schema/handyman-info');

/**
 * Login API swagger document
 */
const loginAPIDocs = {
  'post':{
    'tags':['Common'],
    'summary':'Login with email Id and password',
    'description':'Handyman Login with email Id and password',
    'produces':['application/json'],
    'consumes':['application/json'],
    'parameters':[
      {
        'in':'body',
        'name':'body',
        'description':'emailId and password',
        'schema':{
          'type':'object',
          'properties':{
            'emailId':HandymanInfoProps['email_id'],
            'password':{
              'type':HandymanInfoProps['password'].type,
              'required':HandymanInfoProps['password'].required,
              'example':'12345678'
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
              'example':'You have successfully logged in.'
            },
            'token':{
              'type':'string',
              'example':'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiJVU0VSMDA2Iiwicm9sZSI6InVzZXIiLCJ1c2VyVmVyaWZpY2F0aW9uU3RhdHVzIjoiVmVyaWZpZWQiLCJpYXQiOjE2OTEwMzg5ODJ9.8c0mWkp2orBxmH4ggXzf3efEPSYWsMxpJloTIKD0vTo',
              'required':true
            }
          }
        }
      },
      '500':internalServerResponse,
    }
  }
};

module.exports = {
  loginAPIDocs
};