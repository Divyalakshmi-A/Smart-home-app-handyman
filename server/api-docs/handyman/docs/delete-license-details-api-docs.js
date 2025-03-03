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
        'in':'path',
        'name':'license_id',
        'required':true,
        'description':'ID of the license to delete.',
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
              'example':'License details deleted successfully'
            },
            'response':{
              'type':'string',
              'example':1
            }
          }
        }
      },
      '400':{
        'description':'Bad Request - License details not found or failed deletion.',
        'schema':{
          'type':'object',
          'properties':{
            'error':{
              'type':'string',
              'example':'License details not found'
            }
          }
        }
      },
      '404':{
        'description':'Booking details for the given ID could not be found',
        'schema':{
          'type':'object',
          'properties':{
            'message':{
              'type':'string',
              'example':'404 Booking not found.'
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
