const {internalServerResponse, validationErrorResponse} = require('../../common-responses');

/**
 * Swagger Documentation for Resubmit Review For Verification API
 */
const ResubmitReviewForVerificationAPIDocs = {
  'put':{
    'tags':['Handyman'],
    'description':'API to update handyman document status (Certificate, License, Profile) and resubmission timestamp.',
    'summary':'Update Handyman Document Status and Resubmission Timestamp.',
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
        'in':'body',
        'name':'body',
        'description':'Status of service booking and comment. Comment is required only if the status is "Rejected" or "Cancelled" ',
        'schema':{
          'type':'object',
          'properties':{
            'type':{
              'type':'string',
              'required':true,
              'enum':['Certificate', 'Profile', 'License']
            }
          }
        }
      }],
    'responses':{
      '200':{
        'description':'Success Message',
        'schema':{
          'type':'object',
          'properties':{
            'message':{
              'type':'string',
              'example':'License has been resubmitted successfully'
            }
          }
        }
      },
      '400':{
        'description':'Bad Request',
        'schema':{
          'type':'object',
          'properties':{
            'error':{
              'type':'string',
              'example':'Only reviewed documents can be resubmitted || Document type does not belong to this handyman || Invalid type || Admin has not reviewed yet.'
            }
          }
        }
      },
      '404':{
        'description':'Not Found',
        'schema':{
          'type':'object',
          'properties':{
            'error':{
              'type':'string',
              'example':'Handyman not found'
            }
          }
        }
      },
      '500':internalServerResponse,
      '422':validationErrorResponse
    }
  }
};

module.exports = {ResubmitReviewForVerificationAPIDocs};
