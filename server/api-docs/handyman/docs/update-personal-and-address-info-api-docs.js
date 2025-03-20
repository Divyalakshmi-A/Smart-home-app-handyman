const {internalServerResponse, validationErrorResponse} = require('../../common-responses');

const updatePersonalAndAddressInfoAPIDocs = {
  'put':{
    'tags':['Handyman'],
    'summary':'Update Handyman Personal and Address Info.',
    'description':'API to update handyman personal info',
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
        'name':'first_name',
        'type':'string',
        'example':'Divyalakshmi',
        'description':'User\'s first name (alphabets only).'
      },
      {
        'in':'formData',
        'name':'last_name',
        'type':'string',
        'example':'A',
        'description':'User\'s last name (alphabets only).'
      },
      {
        'in':'formData',
        'name':'contact_number',
        'type':'string',
        'example':'+1 123-456-7890',
        'description':'Valid contact number.'
      },
      {
        'in':'formData',
        'name':'alternate_contact_number',
        'type':'string',
        'example':'+1 123-456-7890',
        'description':'Alternate contact number.'
      },
      {
        'in':'formData',
        'name':'address_line1',
        'type':'string',
        'example':'123 Main St',
        'description':'Address line 1.'
      },
      {
        'in':'formData',
        'name':'address_line2',
        'type':'string',
        'example':'Apt 4B',
        'description':'Address line 2 (optional).'
      },
      {
        'in':'formData',
        'name':'land_mark',
        'type':'string',
        'example':'near park',
        'description':'Land mark (optional).'
      },
      {
        'in':'formData',
        'name':'state',
        'type':'string',
        'example':'California',
        'description':'State name.'
      },
      {
        'in':'formData',
        'name':'city',
        'type':'string',
        'example':'Los Angeles',
        'description':'City name.'
      },
      {
        'in':'formData',
        'name':'country',
        'type':'string',
        'example':'USA',
        'description':'Country name.'
      },
      {
        'in':'formData',
        'name':'postal_code',
        'type':'string',
        'example':'10001',
        'description':'Postal code (4-5 digits).'
      },
      {
        'in':'formData',
        'name':'year_of_experience',
        'type':'string',
        'example':'5',
        'description':'Years of experience in the field.'
      },
      {
        'in':'formData',
        'name':'profile_picture_path',
        'type':'file',
        'description':'Profile Picture (jpg, jpeg, png only).'
      },
      {
        'in':'formData',
        'name':'about_me',
        'type':'string',
        'example':'Providing top-notch plumbing services for over a decade.',
        'description':'About handyman'
      },
      {
        'in':'formData',
        'name':'business_name',
        'type':'string',
        'example':'Doe Plumbing Services',
        'description':'The name of the business'
      },
      {
        'in':'formData',
        'name':'business_type',
        'type':'string',
        'example':'Plumbing',
        'description':'The type of business'
      },
      {
        'in':'formData',
        'name':'referral_code',
        'type':'string',
        'example':'REF123456',
        'description':'Referral code for the handyman'
      },
      {
        'in':'formData',
        'name':'type',
        'type':'string',
        'example':'Individual',
        'enum':['Individual', 'Business'],
        'description':'User\'s type (e.g., Individual or Business).'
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
              'example':'Profile details updated successfully.'
            }
          }
        }
      },
      '400':{
        'description':'Bad response',
        'schema':{
          'type':'object',
          'properties':{
            'error':{
              'type':'string',
              'example':'Only JPG, JPEG, and PNG files are allowed (OR) No changes to update.'
            }
          }
        }
      },
      '500':internalServerResponse,
      '422':validationErrorResponse
    }
  }
};

module.exports = {updatePersonalAndAddressInfoAPIDocs};