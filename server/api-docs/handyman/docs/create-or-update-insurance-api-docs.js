const {internalServerResponse, validationErrorResponse} = require('../../common-responses');

const createOrUpdateInsuranceAPIDocs = {
  'put':{
    'tags':['Handyman'],
    'summary':'Create or Update Handyman Insurance Details',
    'description':'API to create or update handyman insurance details.',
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
        'name':'insurance_id',
        'in':'formData',
        'required':false,
        'description':'The insurance ID is required when updating an existing record.',
        'type':'string',
        'example':'1'
      },
      {
        'name':'insurance_type_id',
        'in':'formData',
        'required':true,
        'description':'ID of the insurance type',
        'type':'string',
        'example':'1'
      },
      {
        'name':'policy_number',
        'in':'formData',
        'required':true,
        'description':'Insurance policy number',
        'type':'string',
        'example':'INS-123456'
      },
      {
        'name':'issued_date',
        'in':'formData',
        'required':true,
        'description':'Insurance issued date (YYYY-MM-DD)',
        'type':'string',
        'format':'date',
        'example':'2024-01-01'
      },
      {
        'name':'expiry_date',
        'in':'formData',
        'required':true,
        'description':'Insurance expiry date (YYYY-MM-DD)',
        'type':'string',
        'format':'date',
        'example':'2025-01-01'
      },
      {
        'name':'insuranceFile',
        'in':'formData',
        'required':false,
        'description':'Upload the insurance proof (JPG, JPEG, PNG, PDF only)',
        'type':'file'
      }
    ],
    'responses':{
      '200':{
        'description':'Success',
        'schema':{
          'type':'object',
          'properties':{
            'message':{
              'type':'string',
              'example':'Insurance details updated successfully || Insurance details added successfully.'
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
              'example':'Failed to update insurance details || Insurance already exists for this handyman || You cannot update this insurance details'
            }
          }
        }
      },
      '422':validationErrorResponse,
      '500':internalServerResponse
    }
  }
};

module.exports = {createOrUpdateInsuranceAPIDocs};
