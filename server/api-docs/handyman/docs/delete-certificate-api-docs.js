const {internalServerResponse, validationErrorResponse} = require('../../common-responses');

/**
 * Delete a certificate for a handyman API Swagger Documentation
 */
const deleteCertificateAPIDocs = {
  'delete':{
    'tags':['Handyman'],
    'summary':'Delete a handyman certificate entry',
    'description':'Deletes a specific certificate entry if it belongs to the given handyman.',
    'produces':['application/json'],
    'parameters':[
      {
        'name':'certificate_id',
        'in':'path',
        'description':'ID of the certificate to be deleted',
        'required':true,
        'type':'string'
      },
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
        'description':'Certificate Deleted Successfully',
        'schema':{
          'type':'object',
          'properties':{
            'message':{
              'type':'string',
              'example':'Certificate deleted successfully.'
            }
          }
        }
      },
      '400':{
        'description':'Bad Request - Invalid certificate ID format or missing required parameters',
        'schema':{
          'type':'object',
          'properties':{
            'error':{
              'type':'string',
              'example':'Invalid certificate ID format.'
            }
          }
        }
      },
      '422':validationErrorResponse,
      '500':internalServerResponse
    }
  }
};

module.exports = {deleteCertificateAPIDocs};
