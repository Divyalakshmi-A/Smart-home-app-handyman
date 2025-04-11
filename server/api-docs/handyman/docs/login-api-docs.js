const {internalServerResponse, validationErrorResponse} = require('../../common-responses');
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
        'description':'emailId, password and optional fcm_id',
        'schema':{
          'type':'object',
          'properties':{
            'email_Id':HandymanInfoProps['email_id'],
            'password':{
              'type':HandymanInfoProps['password'].type,
              'required':HandymanInfoProps['password'].required,
              'example':'12345678'
            },
            'fcm_id':{
              'type':'string',
              'example':'dBmTJwtSQKCI-jjt5LyAyA:APA91bHUYNkws2pVvnC_SQzgkIEK1WcontvOdEz75LJNALMEXy-KdIcBXJDZ8TqeKw1iT3jlsEZiMMiOYP2oykW-zQkRF_g9s470BhojREyEo4nQxRjR757',
              'description':'Optional Firebase Cloud Messaging (FCM) token for push notifications'
            }
          },
          'required':['email_Id', 'password']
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
      '422':validationErrorResponse
    }
  }
};

module.exports = {
  loginAPIDocs
};