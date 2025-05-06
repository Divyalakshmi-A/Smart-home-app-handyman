const {internalServerResponse, validationErrorResponse} = require('../../common-responses');

const createReviewCommentAPIDocs = {
  'post':{
    'tags':['Admin'],
    'summary':'Create a review comment for handyman document',
    'description':'Creates a review comment for a handyman profile, certificate, or license and updates its status to Reviewed.',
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
        'name':'handyman_id',
        'in':'path',
        'required':true,
        'description':'The unique ID of the handyman.',
        'schema':{
          'type':'string',
          'example':'3'
        }
      },
      {
        'name':'body',
        'in':'body',
        'required':true,
        'description':'Review comment and type of document',
        'schema':{
          'type':'object',
          'required':['comment', 'type'],
          'properties':{
            'comment':{
              'type':'string',
              'example':'Proper name is not given',
              'minLength':3,
              'maxLength':255
            },
            'type':{
              'type':'string',
              'enum':['Profile', 'Certificate', 'License'],
              'example':'Profile'
            }
          }
        }
      }
    ],
    'responses':{
      '200':{
        'description':'Review comment created successfully',
        'content':{
          'application/json':{
            'schema':{
              'type':'object',
              'properties':{
                'message':{
                  'type':'string',
                  'example':'Review comment has been  added successfully and notified the handyman'
                }
              }
            }
          }
        }
      },
      '400':{
        'description':'Bad Request – Invalid input or type not pending',
        'content':{
          'application/json':{
            'schema':{
              'type':'object',
              'properties':{
                'error':{
                  'type':'string',
                  'example':'Handyman profile is not in pending status || Handyman certificate is not in pending status || Handyman license is not in pending status || Invalid type || Failed to add review comment'
                }
              }
            }
          }
        }
      },
      '422':validationErrorResponse,
      '500':internalServerResponse
    }
  }
};

module.exports = {createReviewCommentAPIDocs};
