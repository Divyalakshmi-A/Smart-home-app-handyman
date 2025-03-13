const {internalServerResponse} = require('../../common-responses');

/**
 * Get identity type Details API swagger document
 */
const getIdentityTypeDetailsAPIDocs = {
  'get':{
    'tags':['Common'],
    'summary':'Get all government Id types',
    'description':'Fetches a list of all available identity types based on the specified type (Business or Individual).',
    'produces':['application/json'],
    'parameters':[
      {
        'in':'query',
        'name':'type',
        'required':true,
        'description':'Type of identity (Business or Individual).',
        'schema':{
          'type':'string',
          'enum':['Business', 'Individual'],
          'example':'Business'
        }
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
                  'identity_type_id':{
                    'type':'integer',
                    'example':1
                  },
                  'identity_type':{
                    'type':'string',
                    'example':'SSN'
                  },
                  'type':{
                    'type':'string',
                    'example':'Individual'
                  }
                }
              }
            }
          }
        }
      },
      '404':{
        'description':'Bad Request',
        'schema':{
          'type':'object',
          'properties':{
            'error':{
              'type':'string',
              'example':'Invalid type provided. Allowed values are Business or Individual.'
            }
          }
        }
      },
      '500':internalServerResponse
    }
  }
};

module.exports = {getIdentityTypeDetailsAPIDocs};