const {internalServerResponse} = require('../../common-responses');

/**
 * Get license types Details API swagger document
 */
const getLicenseTypesAPIDocs = {
  'get':{
    'tags':['Common'],
    'summary':'Get license Type Details',
    'description':'Fetches a list of all available license types.',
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
                  'license_type_id':{
                    'type':'integer',
                    'example':1
                  },
                  'license_type':{
                    'type':'string',
                    'example':'C-7'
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

module.exports = {getLicenseTypesAPIDocs};