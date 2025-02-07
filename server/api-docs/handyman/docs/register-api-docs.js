const {
  internalServerResponse,
  validationErrorResponse
} = require('../../common-responses');

const registerAPIDocs = {
  'post':{
    'tags':['Common'],
    'description':'API to store handyman Data in Database',
    'produces':['application/json'],
    'consumes':['multipart/form-data'],
    'parameters':[
      {
        'in':'formData',
        'name':'firstName',
        'type':'string',
        'example':'Livingston',
        'description':'User\'s first name (alphabets only).'
      },
      {
        'in':'formData',
        'name':'lastName',
        'type':'string',
        'example':'Immanual',
        'description':'User\'s last name (alphabets only).'
      },
      {
        'in':'formData',
        'name':'emailId',
        'type':'string',
        'example':'livingston@gmail.com',
        'description':'Valid email address.'
      },
      {
        'in':'formData',
        'name':'password',
        'type':'string',
        'example':'Sample.1',
        'description':'Password must be at least 8 characters long and contain uppercase letters, lowercase letters, and symbols \'@$.!%*?&\'.'
      },
      {
        'in':'formData',
        'name':'confirmPassword',
        'type':'string',
        'example':'Sample.1',
        'description':'Should match the password exactly.'
      },
      {
        'in':'formData',
        'name':'mobileNumber',
        'type':'string',
        'example':'+1 123-456-7890',
        'description':'Valid mobile number.'
      },
      {
        'in':'formData',
        'name':'alternateContact',
        'type':'string',
        'example':'+1 123-456-7890',
        'description':'Alternate contact number.'
      },
      {
        'in':'formData',
        'name':'addressLine1',
        'type':'string',
        'example':'123 Main St',
        'description':'Address line 1.'
      },
      {
        'in':'formData',
        'name':'addressLine2',
        'type':'string',
        'example':'Apt 4B',
        'description':'Address line 2 (optional).'
      },
      {
        'in':'formData',
        'name':'city',
        'type':'string',
        'example':'New York',
        'description':'City name.'
      },
      {
        'in':'formData',
        'name':'state',
        'type':'string',
        'example':'NY',
        'description':'State name.'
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
        'name':'postalCode',
        'type':'string',
        'example':'10001',
        'description':'Postal code (4-5 digits).'
      },
      {
        'in':'formData',
        'name':'providingServices',
        'type':'array',
        'items':{'type':'string', 'example':'1'},
        'description':'Services provided by the handyman.'
      },
      {
        'in':'formData',
        'name':'govtIdType',
        'type':'string',
        'example':'1',
        'description':'Government ID type.'
      },
      {
        'in':'formData',
        'name':'govtIdNumber',
        'type':'string',
        'example':'123456789',
        'description':'Government ID number.'
      },
      {
        'in':'formData',
        'name':'govtIdProof',
        'type':'file',
        'description':'Government id proof document (pdf only).'
      },
      {
        'in':'formData',
        'name':'languagesKnown',
        'type':'array',
        'items':{'type':'string', 'example':'English'},
        'description':'Languages the handyman can speak.'
      },
      {
        'in':'formData',
        'name':'yearOfExperience',
        'type':'string',
        'example':'5',
        'description':'Years of experience in the field.'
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
              'example':'OTP sent successfully'
            },
            'token':{
              'type':'string',
              'example':'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyX2lkIjoxMywiaXNfdmVyaWZpZWQiOmZhbHN'
            }
          }
        }
      },
      '400':{
        'description':'400 error response',
        'schema':{
          'type':'object',
          'properties':{
            'message':{
              'type':'string',
              'example':'Password and confirm password are not the same'
            }
          }
        }
      },
      '404':{
        'description':'404 error response',
        'schema':{
          'type':'object',
          'properties':{
            'message':{
              'type':'string',
              'example':'Invalid service category || Upload PDF files only || Invalid government ID type'
            }
          }
        }
      },
      '409':{
        'description':'409 error response',
        'schema':{
          'type':'object',
          'properties':{
            'message':{
              'type':'string',
              'example':'User already exists with this email Id.'
            }
          }
        }
      },
      '500':internalServerResponse,
      '422':validationErrorResponse
    }
  }
};

module.exports = {
  registerAPIDocs
};
