const {internalServerResponse} = require('../../common-responses');

/**
 * Get service category Details API swagger document
 */
const getServiceCategoryDetailsAPIDocs = {
  'get':{
    'tags':['Common'],
    'summary':'Get Service Category Details',
    'description':'Fetches a list of all available service category and their details.',
    'produces':['application/json'],
    'responses':{
      '200':{
        'description':'Successful Response',
        'schema':{
          'type':'object',
          'properties':{
            'serviceCategoryDetails':{
              'type':'array',
              'items':{
                'type':'object',
                'properties':{
                  'category_id':{
                    'type':'integer',
                    'example':1
                  },
                  'category':{
                    'type':'string',
                    'example':'Smart Home Device Installation'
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

module.exports = {getServiceCategoryDetailsAPIDocs};