const {internalServerResponse, validationErrorResponse} = require('../../common-responses');

/**
 * Delete Insurance Details API Swagger Documentation
 */
const deleteInsuranceDetailsAPIDocs = {
  'delete':{
    'tags':['Handyman'],
    'summary':'Delete Insurance Details',
    'description':'Deletes the insurance details of a handyman based on the provided insurance_id.',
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
        'name':'insurance_id',
        'required':true,
        'description':'ID of the insurance to delete.',
        'schema':{
          'type':'string',
          'example':3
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
              'example':'Insurance details deleted successfully'
            },
            'response':{
              'type':'string',
              'example':1
            }
          }
        }
      },
      '404':{
        'description':'Insurance details for the given ID could not be found',
        'schema':{
          'type':'object',
          'properties':{
            'message':{
              'type':'string',
              'example':'Insurance details not found'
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
  deleteInsuranceDetailsAPIDocs
};