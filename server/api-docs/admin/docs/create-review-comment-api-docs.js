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
              'minLength':10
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
        'schema':{
          'type':'object',
          'properties':{
            'message':{
              'type':'string',
              'example':'Profile has been successfully reviewed and notified the handyman || License has been successfully reviewed and notified the handyman || Certificate has been successfully reviewed and notified the handyman'
            }
          }
        }
      },
      '400':{
        'description':'Bad Request – Invalid input or type not pending',
        'schema':{
          'type':'object',
          'properties':{
            'error':{
              'type':'string',
              'example':'Handyman is not verified. || License status is already in {reviewed || rejected || approved} status so cannot add review comment.|| Certificate status is already in {reviewed || rejected || approved} status so cannot add review comment. ||Profile status is already in {reviewed || rejected || approved} status so cannot add review comment. || Invalid type || Failed to add review comment || Handyman certificate not found|| Handyman license not found|| Handyman profile not found'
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
