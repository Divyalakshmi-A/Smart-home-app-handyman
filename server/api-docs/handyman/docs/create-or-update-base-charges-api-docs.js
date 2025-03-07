const {internalServerResponse, validationErrorResponse} = require('../../common-responses');

const createOrUpdateBaseChargeAPIDocs = {
  'put':{
    'tags':['Handyman'],
    'summary':'Create or Update Handyman Base charge.',
    'description':'API to Create or Update handyman base charge details.',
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
        'name':'Create/Update handyman base charge',
        'in':'body',
        'description':'Required Fields are service_id, base_charge, base_charge_type. Give price_id if you want to update the existing base charge.',
        'required':true,
        'schema':{
          'type':'object',
          'properties':{
            'price_id':{
              'type':'string',
              'example':2
            },
            'service_id':{
              'type':'string',
              'example':'1'
            },
            'base_charge':{
              'type':'number',
              'example':25.99
            },
            'base_charge_type':{
              'type':'string',
              'enum':['Hourly']
            }
          },
          'required':['service_id', 'base_charge', 'base_charge_type']
        }
      }
    ],
    'responses':{
      '200':{
        'description':'Success Message',
        'schema':{
          'type':'object',
          'properties':{
            'message':{
              'type':'string',
              'example':'Base charges updated successfully || Base charges added successfully.'
            }
          }
        }
      },
      '400':{
        'description':'Bad request error',
        'schema':{
          'type':'object',
          'properties':{
            'message':{
              'type':'string',
              'example':'Failed to update base charges || Cannot update existing service || Invalid price ID || Base charges already exists for this service || This service is not provided by you'
            }
          }
        }
      },
      '500':internalServerResponse,
      '422':validationErrorResponse
    }
  }
};

module.exports = {createOrUpdateBaseChargeAPIDocs};