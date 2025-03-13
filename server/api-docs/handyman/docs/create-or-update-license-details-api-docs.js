const {internalServerResponse, validationErrorResponse} = require('../../common-responses');

const createOrUpdateLicenseDetailsAPIDocs = {
  'put':{
    'tags':['Handyman'],
    'summary':'Create or Update Handyman License details.',
    'description':'API to Create or Update handyman license details.',
    'produces':['application/json'],
    'consumes':['multipart/form-data'],
    'parameters':[
      {
        'name':'Authorization',
        'in':'header',
        'required':true,
        'description':'Bearer token for authorization',
        'schema':{
          'type':'String',
          'example':'Bearer <token>'
        }
      },
      {
        'in':'formData',
        'name':'licenseId',
        'type':'string',
        'example':['1'],
        'description':'The license id is a unique ID'
      },
      {
        'in':'formData',
        'name':'licenseType',
        'type':'string',
        'example':['1'],
        'description':'Id of License type'
      },
      {
        'in':'formData',
        'name':'licenseNumber',
        'type':'string',
        'example':'123456',
        'description':'License number.'
      },
      {
        'in':'formData',
        'name':'licenseIssuedDate',
        'type':'date',
        'description':'License Issued date.'
      },
      {
        'in':'formData',
        'name':'licenseExpiryDate',
        'type':'date',
        'description':'License Expiry date.'
      },
      {
        'in':'formData',
        'name':'licenseProof',
        'type':'file',
        'description':'Upload the license proof image or pdf(jpg,jpeg,png,pdf only).'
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
              'example':'License Details updated successfully || License Details added successfully.'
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
              'example':'Failed to update license details || License already exists for this handyman || License proof document is required || License Details not found || License has expired || License issued date is in the future || License expiry date is before issued date || Upload Image or pdf files || Invalid License type'
            }
          }
        }
      },
      '500':internalServerResponse,
      '422':validationErrorResponse
    }
  }
};

module.exports = {createOrUpdateLicenseDetailsAPIDocs};