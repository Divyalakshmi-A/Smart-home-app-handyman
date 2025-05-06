const {internalServerResponse, validationErrorResponse} = require('../../common-responses');

/**
 * API documentation for Update Approved Status 
 */
const updateRejectionStatusAPIDocs = {
  'patch':{
    'tags':['Admin'],
    'summary':'Approve Handyman Certificate, License, or Profile',
    'description':'Allows the admin to Approve a handyman certificate, license, or profile by updating its status. Only records with "Pending" status are eligible for approval.',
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
        'description':'ID of the handyman to approve profile status',
        'schema':{
          'type':'string',
          'example':'3'
        }
      },
      {
        'name':'body',
        'in':'body',
        'required':true,
        'description':'Approve type',
        'schema':{
          'type':'object',
          'properties':{
            'type':{
              'type':'string',
              'enum':['Certificate', 'License', 'Profile'],
              'example':'Certificate'
            }
          }
        }
      }
    ],
    'responses':{
      '200':{
        'description':'Approve processed successfully',
        'schema':{
          'type':'object',
          'properties':{
            'message':{
              'type':'string',
              'example':'Certificate has been approved and notified the handyman.'
            }
          }
        }
      },
      '400':{
        'description':'Bad Request - Approval is only allowed when the status is Pending.',
        'schema':{
          'type':'object',
          'properties':{
            'error':{
              'type':'string',
              'example':'Approval is only allowed when the status is Pending.'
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
              'example':'Handyman not found.'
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