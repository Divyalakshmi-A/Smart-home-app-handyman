const {internalServerResponse, validationErrorResponse} = require('../../common-responses');

const upsertCertificateDetailsAPIDocs = {
  'put':{
    'tags':['Handyman'],
    'summary':'Create or Update Handyman Certificate Details',
    'description':'API to create or update handyman certificate details',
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
        'in':'formData',
        'name':'certificate_id',
        'type':'string',
        'example':'12345',
        'description':'Unique certificate ID of the handyman.'
      },
      {
        'in':'formData',
        'name':'certification_number',
        'type':'string',
        'example':'000123',
        'description':'Unique certification number.'
      },
      {
        'in':'formData',
        'name':'certification_type_id',
        'type':'string',
        'example':'2',
        'description':'Certification type ID.'
      },
      {
        'in':'formData',
        'name':'certificate_issued_date',
        'type':'string',
        'example':'2023-01-01',
        'description':'Date when the certificate was issued (YYYY-MM-DD).'
      },
      {
        'in':'formData',
        'name':'certificate_expiry_date',
        'type':'string',
        'example':'2025-01-01',
        'description':'Date when the certificate expires (YYYY-MM-DD).'
      },
      {
        'in':'formData',
        'name':'file',
        'type':'file',
        'description':'Certificate file (PDF, JPG, PNG, JPEG only).'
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
              'example':'Certificate details updated successfully || Certificate details added successfully.'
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
              'example':'Certificate already verified || There are no changes to update || Issue date should be before expiry date || Invalid Issued date || Invalid Expiry date || Only PDF, JPG, PNG, and JPEG files are allowed || Failed to upload file || upload the file || Failed to update certificate details || License has expired || License issued date is in the future || Invalid certification type || Certificate already exists for this handyman || Certificate not found or does not belong to the specified handyman || Certificate type not found.'
            }
          }
        }
      },
      '500':internalServerResponse,
      '422':validationErrorResponse
    }
  }
};

module.exports = {upsertCertificateDetailsAPIDocs};
