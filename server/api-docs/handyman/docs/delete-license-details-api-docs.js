const {internalServerResponse, validationErrorResponse} = require('../../common-responses');

/**
 * Delete License Details API Swagger Documentation
 */
const deleteLicenseDetailsAPIDocs = {
  'delete':{
    'tags':['Handyman'],
    'summary':'Delete License Details',
    'description':'Deletes the license details of a handyman based on the provided license_id.',
    'produces':['application/json'],
    'parameters':[
      {
        'in':'header',
        'name':'Authorization',
        'required':true,
        'description':'Bearer token for authentication',
        'schema':{
          'type':'string',
          'example':'Bearer <token>'
        }
      },
      {
        'in':'path',
        'name':'license_id',
        'required':true,
        'description':'ID of the license to delete.',
        'schema':{
          'type':'string',
          'example':'3'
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
              'example':'License details deleted successfully'
            }
          }
        }
      },
      '404':{
        'description':'License details for the given ID could not be found',
        'schema':{
          'type':'object',
          'properties':{
            'status':{
              'type':'integer',
              'example':404
            },
            'message':{
              'type':'string',
              'example':'License details not found'
            }
          }
        }
      },
      '422':validationErrorResponse,
      '500':internalServerResponse
    }
  }
};

module.exports = {
  deleteLicenseDetailsAPIDocs
};
