const {internalServerResponse, validationErrorResponse, unauthorizedErrorResponse} = require('../../common-responses');

/**
 * Forgot password email validation API swagger document
 */
const validateEmailAPIDocs = {
  'post':{
    'tags':['Common'],
    'summary':'Forgot password email id validation.',
    'description':'Forgot password email id validation.',
    'produces':['application/json'],
    'consumes':['application/json'],
    'parameters':[
      {
        'in':'body',
        'name':'body',
        'description':'email_id',
        'required':true,
        'schema':{
          'type':'object',
          'properties':{
            'email_id':{
              'type':'string',
              'required':true,
              'example':'muthuram.m@kaaviansys.com'
            } 
          }
        }
      }
    ],
    'responses':{
      '200':{
        'description':'Successful Response',
        'schema':{
          'type':'object',
          'properties':{
            'message':{
              'type':'string',
              'example':'OTP sent successfully'
            },
            'token':{
              'type':'string',
              'example':'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiJVU0VSMDAxIiwidXNlclZlcmlmaWNhdGlvblN0YXR1cyI6IlZlcmlmaWVkIiwib3RwIjoiJDJhJDA2JEtSNFdrRDR0alQ2UDFwU0xDRlAwNmV6V1Fzb2h6Zm9YUWJXejd1amhVcmJDcXUuc3dLMzZhIiwiaWF0IjoxNjkyMjUyMzc1fQ.AAuOcQJdK3375lm0LchOTOFQ8k_J1w8DtmOIifqAaAw'
            }
          }
        }
      },
      '404':{
        'description':'Not Found',
        'schema':{
          'type':'object',
          'properties':{
            'error':{
              'type':'string',
              'example':'Email id does not exist'
            }
          }
        }
      },
      '401':unauthorizedErrorResponse,
      '422':validationErrorResponse,
      '500':internalServerResponse
    }
  }
};

module.exports = {validateEmailAPIDocs};