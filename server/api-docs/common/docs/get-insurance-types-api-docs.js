const {internalServerResponse} = require('../../common-responses');

/**
 * Get certificate types Details API swagger document
 */
const getInsuranceTypesAPIDocs = {
  'get':{
    'tags':['Common'],
    'summary':'Get insurance types Details',
    'description':'Fetches a list of all available insurance types.',
    'produces':['application/json'],
    'responses':{
      '200':{
        'description':'Successfull Response',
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
                    'example':'Refrigerant Handling Certification'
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