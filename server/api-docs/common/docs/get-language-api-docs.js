const {internalServerResponse} = require('../../common-responses');

/**
 * Get Language Details API swagger document
 */
const getLanguageDetailsAPIDocs = {
  'get':{
    'tags':['Common'],
    'summary':'Get Language Details',
    'description':'Fetches a list of all available languages and their details.',
    'produces':['application/json'],
    'responses':{
      '200':{
        'description':'Successful Response',
        'schema':{
          'type':'object',
          'properties':{
            'languageDetails':{
              'type':'array',
              'items':{
                'type':'object',
                'properties':{
                  'language_id':{
                    'type':'integer',
                    'example':1
                  },
                  'language':{
                    'type':'string',
                    'example':'English'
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

module.exports = {getLanguageDetailsAPIDocs};