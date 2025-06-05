const {internalServerResponse} = require('../../common-responses');

/**
 * Get Lead Charge API Swagger Documentation
 */
const getLeadChargeAPIDocs = {
  'get':{
    'tags':['Common'],
    'summary':'Get lead charge set by admin',
    'description':'Returns the current lead charge configured by the admin.',
    'produces':['application/json'],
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
      }
    ],
    'responses':{
      '200':{
        'description':'Lead charge value fetched successfully.',
        'schema':{
          'type':'object',
          'properties':{
            'leadCharge':{
              'type':'string',
              'example':'$50'
            }
          }
        }
      },
      '400':{
        'description':'Returned when the admin has not set any lead charge value.',
        'schema':{
          'type':'object',
          'properties':{
            'error':{
              'type':'string',
              'example':'No lead charge has been assigned yet.'
            }
          }
        }
      },
      '500':internalServerResponse
    }
  }
};

module.exports = {getLeadChargeAPIDocs};