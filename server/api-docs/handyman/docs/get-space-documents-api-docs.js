const {internalServerResponse, validationErrorResponse} = require('../../common-responses');

/**
 * Get Space Documents API Swagger Document
 */
const getSpaceDocumentsAPIDocs = {
  'get':{
    'tags':['Handyman'],
    'summary':'Get Handyman Documents',
    'description':'Fetches documents like insurance, certificate, license, or identity for a specific handyman.',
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
        'name':'type',
        'in':'query',
        'required':true,
        'description':'Type of document (insurance, certificate, license, identity)',
        'schema':{
          'type':'string',
          'example':'license'
        }
      },
      {
        'name':'Id',
        'in':'query',
        'required':true,
        'description':'Document ID for retrieval',
        'schema':{
          'type':'number',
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
            'insurance':{
              'type':'string',
              'description':'Base64 encoded insurance file (if applicable)',
              'example':'data:application/pdf;base64,encoded-data'
            },
            'certificate':{
              'type':'string',
              'description':'Base64 encoded certificate file (if applicable)',
              'example':'data:application/pdf;base64,encoded-data'
            },
            'license':{
              'type':'string',
              'description':'Base64 encoded license file (if applicable)',
              'example':'data:application/pdf;base64,encoded-data'
            },
            'identity':{
              'type':'string',
              'description':'Base64 encoded identity file (if applicable)',
              'example':'data:application/pdf;base64,encoded-data'
            }
          }
        }
      },
      '400':{
        'description':'Invalid document type',
        'schema':{
          'type':'object',
          'properties':{
            'error':{
              'type':'string',
              'example':'Invalid document type || Insurance filepath not found || License filepath not found || Certificate filepath not found || Identity filepath not found || File not found in the space.'
            }
          }
        }
      },
      '500':internalServerResponse,
      '422':validationErrorResponse
    }
  }
};

module.exports = {getSpaceDocumentsAPIDocs};
