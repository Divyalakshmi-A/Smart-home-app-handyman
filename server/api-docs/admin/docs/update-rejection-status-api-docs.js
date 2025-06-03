const {internalServerResponse, validationErrorResponse} = require('../../common-responses');

/**
 * API documentation for Update Rejection Status 
 */
const updateRejectionStatusAPIDocs = {
  'patch':{
    'tags':['Admin'],
    'summary':'Reject Handyman Certificate, License, or Profile',
    'description':'Allows the admin to reject a handyman certificate, license, or profile by updating its status and providing a rejection comment. Only records with "Pending" status are eligible for rejection.',
    'produces':['application/json'],
    'consumes':['application/json'],
    'parameters':[
      {
        'name':'Authorization',
        'in':'header',
        'required':true,
        'description':'Bearer token for admin authorization',
        'schema':{
          'type':'string',
          'example':'Bearer <token>'
        }
      },
      {
        'name':'handyman_id',
        'in':'path',
        'required':true,
        'description':'ID of the handyman to reject document/profile for',
        'schema':{
          'type':'string',
          'example':'3'
        }
      },
      {
        'name':'body',
        'in':'body',
        'required':true,
        'description':'Rejection type and comment',
        'schema':{
          'type':'object',
          'required':['type', 'rejectionComment'],
          'properties':{
            'type':{
              'type':'string',
              'enum':['Certificate', 'License', 'Profile'],
              'example':'Certificate'
            },
            'rejectionComment':{
              'type':'string',
              'minLength':5,
              'maxLength':255,
              'example':'Rejected due to missing documents'
            }
          }
        }
      }
    ],
    'responses':{
      '200':{
        'description':'Rejection processed successfully',
        'schema':{
          'type':'object',
          'properties':{
            'message':{
              'type':'string',
              'example':'Certificate has been rejected and notify the handyman.'
            }
          }
        }
      },
      '400':{
        'description':'Bad Request - Only "Pending" records can be rejected or invalid type',
        'schema':{
          'type':'object',
          'properties':{
            'error':{
              'type':'string',
              'example':'Rejection is only allowed when the status is Pending.'
            }
          }
        }
      },
      '404':{
        'description':'Handyman not found',
        'schema':{
          'type':'object',
          'properties':{
            'error':{
              'type':'string',
              'example':'Profile not found. || Certificate not found. || License not Found.'
            }
          }
        }
      },
      '422':validationErrorResponse,
      '500':internalServerResponse
    }
  }
};

module.exports = {updateRejectionStatusAPIDocs};