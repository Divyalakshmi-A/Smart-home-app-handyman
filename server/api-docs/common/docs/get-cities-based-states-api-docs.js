const {internalServerResponse, validationErrorResponse} = require('../../common-responses');

/**
 * Get Cities Based on State API Swagger Documentation
 */
const getCitiesBasedStatesAPIDocs = {
  'get':{
    'tags':['Common'],
    'summary':'Get all cities for a given state',
    'description':'Fetches a list of cities for the given state code, excluding county cities.',
    'produces':['application/json'],
    'parameters':[
      {
        'name':'state_code',
        'in':'query',
        'description':'The state code to fetch cities for (e.g., "CA" for California).',
        'required':true,
        'type':'string',
        'example':'CA',
        'pattern':'^[a-zA-Z]{2}$'
      }
    ],
    'responses':{
      '200':{
        'description':'Successful Response',
        'schema':{
          'type':'object',
          'properties':{
            'cities':{
              'type':'array',
              'items':{
                'type':'string',
                'example':'Los Angeles'
              }
            }
          }
        }
      },
      '400':{
        'description':'No Cities Found',
        'schema':{
          'type':'object',
          'properties':{
            'error':{
              'type':'string',
              'example':'State code is required || Invalid state code || city is not found for the given state'
            }
          }
        }
      },
      '422':validationErrorResponse,
      '500':internalServerResponse
    }
  }
};

module.exports = {getCitiesBasedStatesAPIDocs};
