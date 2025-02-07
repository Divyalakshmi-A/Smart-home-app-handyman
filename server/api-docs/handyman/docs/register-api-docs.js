const {internalServerResponse, validationErrorResponse} = require('../../common-responses');

const registerAPIDocs = {
  'post':{
    'tags':['Common'],
    'description':'API to store handyman Data in Database',
    'produces':['application/json'],
    'consumes':['application/json'],
    'parameters':[
      {
        'name':'Register Handyman',
        'in':'body',
        'description':'Should have firstName, lastName, email, password, confirmPassword, mobileNumber, addressLine1, city, state, country, postalCode, providingServices, govtIdType, govtIdNumber, languagesKnown, yearOfExperience',
        'required':true,
        'schema':{
          'type':'object',
          'properties':{
            'firstName':{
              'type':'string',
              'example':'Livingston',
              'description':'User\'s first name (alphabets only).'
            },
            'lastName':{
              'type':'string',
              'example':'Immanual',
              'description':'User\'s last name (alphabets only).'
            },
            'emailId':{
              'type':'string',
              'example':'livingston@gmail.com',
              'description':'Valid email address'
            },
            'password':{
              'type':'string',
              'example':'Sample.1',
              'description':'value with at least 8 characters required and Capital letters, small letters and these symbols "@$.!%*?&" are allowed'
            },
            'confirmPassword':{
              'type':'string',
              'example':'Sample.1',
              'description':'Should be exactly same as the password'
            }
          },
          'required':['firstName', 'lastName', 'email', 'password', 'confirmPassword', 'mobileNumber', 'addressLine1', 'city', 'state', 'country', 'postalCode', 'providingServices', 'govtIdType', 'govtIdNumber', 'languagesKnown', 'yearOfExperience']
        }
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