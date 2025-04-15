const {internalServerResponse, validationErrorResponse} = require('../../common-responses');

const registerAPIDocs = {
  'post':{
    'tags':['Common'],
    'description':'API to store handyman Data in Database',
    'produces':['application/json'],
    'consumes':['multipart/form-data'],
    'parameters':[
      {
        'in':'formData',
        'name':'type',
        'type':'string',
        'example':'Individual',
        'enum':['Individual', 'Business'],
        'description':'User\'s type (e.g., Individual or Business).'
      },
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
        'name':'businessName',
        'type':'string',
        'example':'ABC corps pvt.ltd.',
        'description':'Enter name of the company'
      },
      {
        'in':'formData',
        'name':'businessType',
        'type':'string',
        'example':'LLC',
        'enum':['LLC', 'Sole proprietorship', 'S-CORP', 'C-CORP'],
        'description':'Type of the business.'
      },
      {
        'in':'formData',
        'name':'profilePicture',
        'type':'file',
        'description':'Profile picture or logo of the company(JPG, JPEG, PNG only).'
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
        'name':'providingServices[]',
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
        'description':'Government id proof document (PDF, JPG, JPEG, PNG only).'
      },
      {
        'in':'formData',
        'name':'languagesKnown[]',
        'type':'array',
        'items':{'type':'string', 'example':'en'},
        'description':'Languages the handyman can speak in languange code.'
      },
      {
        'in':'formData',
        'name':'yearsOfExperience',
        'type':'string',
        'example':'5',
        'description':'Years of experience in the field.'
      },
      {
        'in':'formData',
        'name':'serviceAreas[]',
        'type':'array',
        'items':{
          'type':'object',
          'properties':{
            'state':{
              'in':'formData',
              'name':'state',
              'type':'string',
              'example':'California'
            },
            'city':{
              'in':'formData',
              'name':'city',
              'type':'string',
              'example':'Los Angeles'
            }
          }
        },
        'collectionFormat':'multi',
        'description':'Areas where services are provided.'
      },
      {
        'in':'formData',
        'name':'licenseProof',
        'type':'file',
        'description':'License proof document(PDF, JPG, JPEG, PNG only).'
      },
      {
        'in':'formData',
        'name':'licenseDetails',
        'type':'object',
        'properties':{
          'licenseType':{'type':'string', 'example':'1'},
          'licenseNumber':{'type':'string', 'example':'123456'},
          'licenseIssuedDate':{'type':'string', 'example':'2021-02-21'},
          'licenseExpiryDate':{'type':'string', 'example':'2024-03-23'}
        },
        'description':'Details of the handyman\'s license.'
      },
      {
        'in':'formData',
        'name':'aboutMe',
        'type':'string',
        'example':'I\'m your go-to problem-solver for all things related to home repairs and maintenance. Whether it\'s fixing a leaky faucet, patching drywall, installing shelves, or even doing small electrical or plumbing jobs — I handle it all.',
        'description':'Brief description about the handyman.'
      },
      {
        'in':'formData',
        'name':'isBackgroundCheck',
        'type':'boolean',
        'example':true,
        'description':'Indicates if a background check has been completed.'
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
            'error':{
              'type':'string',
              'example':'Password and confirm password are not the same || Id proof is required || Limit exceeded. Only one Id proof can be uploaded || Limit exceeded. Only one profile picture can be uploaded || Limit exceeded. Only one license file can be uploaded || Invalid service category || Invalid government ID type || Location already exists || Upload PDF or Image files only || License has expired || License issued date is in the future || License expiry date is before issued date || Please upload the license proof document'
            }
          }
        }
      },
      '409':{
        'description':'409 error response',
        'schema':{
          'type':'object',
          'properties':{
            'error':{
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
