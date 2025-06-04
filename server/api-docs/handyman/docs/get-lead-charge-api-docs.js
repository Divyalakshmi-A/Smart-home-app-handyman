const {internalServerResponse} = require('../../common-responses');

/**
 * Get Lead Charge API Swagger Documentation
 */
const getLeadChargeAPIDocs = {
  'get':{
    'tags':['Handyman'],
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
        'description':'When no lead charge is configured by the admin',
        'schema':{
          'type':'object',
          'properties':{
            'error':{
              'type':'string',
              'example':'Lead charge not set yet.'
            }
          }
        }
      },
      '500':internalServerResponse
    }
  }
};

module.exports = {getLeadChargeAPIDocs};