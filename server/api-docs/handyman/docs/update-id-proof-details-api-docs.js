const {internalServerResponse, validationErrorResponse} = require('../../common-responses');

const updateIdProofDetailsAPIDocs = {
  'put':{
    'tags':['Handyman'],
    'summary':'Update Handyman ID Proof Details',
    'description':'API to update handyman ID proof details',
    'produces':['application/json'],
    'consumes':['multipart/form-data'],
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
        'in':'path',
        'name':'identity_id',
        'type':'string',
        'example':'12345',
        'description':'Unique identity ID of the handyman.'
      },
      {
        'in':'formData',
        'name':'identity_number',
        'type':'string',
        'example':'A12345678',
        'description':'Identity number (e.g., SSN, EIN, etc.).'
      },
      {
        'in':'formData',
        'name':'identity_type_id',
        'type':'string',
        'example':'2',
        'description':'Identity type ID (e.g., 1: SSN, 2: EIN, etc.).'
      },
      {
        'in':'formData',
        'name':'file',
        'type':'file',
        'description':'ID proof file (jpg, jpeg, png, pdf only).'
      }
    ],
    'responses':{
      '200':{
        'description':'Success Message',
        'schema':{
          'type':'object',
          'properties':{
            'message':{
              'type':'string',
              'example':'ID proof details updated successfully.'
            }
          }
        }
      },
      '400':{
        'description':'Bad Request',
        'schema':{
          'type':'object',
          'properties':{
            'message':{
              'type':'string',
              'example':'No valid fields provided for update || Identity Proof is already verified || There is no changes to update || Invalid identity type.'
            }
          }
        }
      },
      '404':{
        'description':'Not Found',
        'schema':{
          'type':'object',
          'properties':{
            'message':{
              'type':'string',
              'example':'Identity details not found || Invalid file format.'
            }
          }
        }
      },
      '500':internalServerResponse,
      '422':validationErrorResponse
    }
  }
};

module.exports = {updateIdProofDetailsAPIDocs};
