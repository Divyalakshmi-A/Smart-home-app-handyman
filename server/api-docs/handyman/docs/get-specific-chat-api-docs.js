const {internalServerResponse, validationErrorResponse} = require('../../common-responses');
const {UserInfoProps} = require('../../schema/user-info');
const {MessageProps} = require('../../schema/message');

/**
 * Get specific chat details swagger document
 */
const getSpecificChatAPIDocs = {
  'get':{
    'tags':['Handyman'],
    'summary':'Get user details along with messages',
    'description':'Fetches the details of the user along with their messages',
    'produces':['application/json'],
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
        'in':'path',
        'name':'booking_id',
        'required':true,
        'description':'Booking ID to fetch details.',
        'schema':{
          'type':'integer',
          'example':1
        }
      },
      {
        'in':'path',
        'name':'chat_id',
        'required':true,
        'description':'Chat ID to fetch details.',
        'schema':{
          'type':'integer',
          'example':1
        }
      }
    ],
    'responses':{
      '200':{
        'description':'Successful Response',
        'schema':{
          'type':'object',
          'properties':{
            'first_name':UserInfoProps.first_name,
            'last_name':UserInfoProps.last_name,
            'messages':{
              'type':'array',
              'items':{
                'type':'object',
                'properties':{
                  'message_id':MessageProps.message_id,
                  'sender_type':MessageProps.sender_type,
                  'message':{
                    'type':'string',
                    'example':'Hello from test script!'
                  },
                  'read_status':MessageProps.read_status,
                  'created_at':MessageProps.created_at,
                  'updated_at':MessageProps.updated_at
                }
              }
            }
          }
        }
      },
      '500':internalServerResponse,
      '422':validationErrorResponse,
      '400':{
        'description':'Bad Request',
        'schema':{
          'type':'object',
          'properties':{
            'error':{
              'type':'string',
              'example':'Handyman has no access to this booking. || User mismatch between booking and chat. || Chat not found for this booking. || Message sent by unauthorized user.'
            }
          }
        }
      }
    }
  }
};

module.exports = {getSpecificChatAPIDocs};