const {internalServerResponse} = require('../../common-responses');

/**
 * Get identity type Details API swagger document
 */
const getIdentityTypeDetailsAPIDocs = {
  'get':{
    'tags':['Common'],
    'summary':'Get Identity Type Details',
    'description':'Fetches a list of all available identity type and their details.',
    'produces':['application/json'],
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
                  }
                }
              }
            }
          }
        }
      },
      '500':internalServerResponse
    }
  }
};

module.exports = {getIdentityTypeDetailsAPIDocs};