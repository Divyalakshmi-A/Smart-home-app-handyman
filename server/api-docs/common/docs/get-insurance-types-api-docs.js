const {internalServerResponse} = require('../../common-responses');

/**
 * Get certificate types Details API swagger document
 */
const getInsuranceTypesAPIDocs = {
  'get':{
    'tags':['Common'],
    'summary':'Get all insurance types',
    'description':'Fetches a list of all available insurance types.',
    'produces':['application/json'],
    'responses':{
      '200':{
        'description':'Successful Response',
        'schema':{
          'type':'object',
          'properties':{
            'licenseTypes':{
              'type':'array',
              'items':{
                'type':'object',
                'properties':{
                  'insurance_type_id':{
                    'type':'integer',
                    'example':1
                  },
                  'insurance_type':{
                    'type':'string',
                    'example':'General Liability Insurance'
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

module.exports = {getInsuranceTypesAPIDocs};