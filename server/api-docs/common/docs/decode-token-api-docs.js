const {internalServerResponse} = require('../../common-responses');

const decodeTokenAPI = {
  'post':{
    'tags':['Common'],
    'summary':'Decode JWT token and verify the user',
    'description':'Decode JWT token and verify the end user based on role',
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
        'description':'Success response',
        'schema':{
          'type':'object',
          'properties':{
            'message':{
              'type':'string',
              'example':'Verification successful'
            },
            'isValid':{
              'type':'boolean',
              'example':true
            },
            'role':{
              'type':'string',
              'example':'Admin'
            }
          }
        }
      },
      '401':{
        'description':'Unauthorized access',
        'schema':{
          'type':'object',
          'properties':{
            'error':{
              'type':'string',
              'example':'Token decoding failed'
            }
          }
        }
      },
      '403':{
        'description':'Forbidden access',
        'schema':{
          'type':'object',
          'properties':{
            'error':{
              'type':'string',
              'example':'Unauthorized access'
            }
          }
        }
      },
      '500':internalServerResponse
    }
  }
};

module.exports = {decodeTokenAPI};