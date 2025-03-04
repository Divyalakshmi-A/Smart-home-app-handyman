const {internalServerResponse, validationErrorResponse} = require('../../common-responses');

/**
 * Update Preferred Locations API Swagger Documentation
 */
const updatePreferredLocationsAPIDocs = {
  'put':{
    'tags':['Handyman'],
    'summary':'Update Preferred Locations.',
    'description':'Update the preferred locations for a user.',
    'produces':['application/json'],
    'consumes':['application/json'],
    'parameters':[
      {
        'name':'Authorization',
        'in':'header',
        'required':true,
        'description':'Bearer token for authorization',
        'schema':{
          'type':'string',
          'example':'Bearer <token>'
        }
      },
      {
        'in':'body',
        'name':'body',
        'description':'Preferred locations details',
        'required':true,
        'schema':{
          'type':'object',
          'properties':{
            'preferredLocations':{
              'type':'array',
              'items':{
                'type':'object',
                'properties':{
                  'service_area_id':{
                    'type':'integer',
                    'example':null,
                    'description':'The ID of the service area (null if new)'
                  },
                  'state':{
                    'type':'string',
                    'example':'California',
                    'description':'The state of the preferred location'
                  },
                  'city':{
                    'type':'string',
                    'example':'Los Angeles',
                    'description':'The city of the preferred location'
                  },
                  'is_selected':{
                    'type':'boolean',
                    'example':true,
                    'description':'Indicates if the location is selected'
                  }
                }
              }
            }
          }
        }
      }
    ],
    'responses':{
      '200':{
        'description':'Preferred locations updated successfully',
        'schema':{
          'type':'object',
          'properties':{
            'message':{
              'type':'string',
              'example':'Preferred locations updated successfully.'
            }
          }
        }
      },  
      '400':{
        'description':'Bad response',
        'schema':{
          'type':'object',
          'properties':{
            'message':{
              'type':'string',
              'example':'Invalid state. (OR) The city LosAngeles does not belong to the state NewYork. (OR) Location already exists.'
            }
          }
        }
      },
      '422':validationErrorResponse,
      '500':internalServerResponse
    }
  }
};

module.exports = {updatePreferredLocationsAPIDocs};