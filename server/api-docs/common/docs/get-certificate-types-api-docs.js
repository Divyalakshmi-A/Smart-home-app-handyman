const {internalServerResponse} = require('../../common-responses');

/**
 * Get certificate types Details API swagger document
 */
const getCertificateTypesAPIDocs = {
  'get':{
    'tags':['Common'],
    'summary':'Get certificate types Details',
    'description':'Fetches a list of all available certificate types.',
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
                  'certification_type_id':{
                    'type':'integer',
                    'example':1
                  },
                  'certification_type':{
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

module.exports = {getCertificateTypesAPIDocs};