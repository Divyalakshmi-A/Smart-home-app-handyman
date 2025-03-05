const {internalServerResponse} = require('../../common-responses');

/**
 * Get all languages API swagger document
 */
const getAllLanguagesAPIDocs = {
  'get':{
    'tags':['Common'],
    'summary':'Get All Languages',
    'description':'Fetches a list of all available languages.',
    'produces':['application/json'],
    'responses':{
      '200':{
        'description':'All languages fetched successfully.',
        'content':{
          'application/json':{
            'schema':{
              'type':'object',
              'properties':{
                'languages':{
                  'type':'array',
                  'items':{
                    'type':'object',
                    'properties':{
                      'code':{
                        'type':'string',
                        'example':'en'
                      },
                      'name':{
                        'type':'string',
                        'example':'English'
                      }
                    }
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

module.exports = {getAllLanguagesAPIDocs};