const {internalServerResponse} = require('../../common-responses');

/**
 * Get identity type Details API Swagger document
 */
const getIdentityTypeDetailsAPIDocs = {
  'get':{
    'tags':['Common'],
    'summary':'Get all government ID types',
    'description':'Fetches a list of all available identity types based on the specified type (Business or Individual).',
    'produces':['application/json'],
    'parameters':[
      {
        'in':'query',
        'name':'type',
        'required':true,
        'description':'Type of identity (Business or Individual).',
        'type':'string',
        'enum':['Business', 'Individual'],
        'example':'Business'
      }
    ],
    'responses':{
      '200':{
        'description':'Successful Response',
        'schema':{
          'type':'object',
          'properties':{
            'identityTypeDetails':{
              'type':'array',
              'items':{
                'type':'object',
                'properties':{
                  'identity_type_id':{'type':'integer', 'example':1},
                  'identity_type':{'type':'string', 'example':'SSN'},
                  'type':{'type':'string', 'example':'Individual'}
                }
              }
            }
          }
        }
      },
      '400':{
        'description':'Not Found - No identity types found',
        'schema':{
          'type':'object',
          'properties':{
            'error':{'type':'string', 'example':'No identity types found for the given type.'}
          }
        }
      },
      '500':internalServerResponse
    }
  }
};

module.exports = {getIdentityTypeDetailsAPIDocs};
