const {internalServerResponse} = require('../../common-responses');

/**
 * Create Setup Intents API Swagger Documentation
 */
const createSetupIntentsAPIDocs  = {
  'post':{
    'tags':['Stripe'],
    'summary':'Create Setup Intents',
    'description':'API to create a stripe setup intent to securely save a payment method for future use.',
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
      }
    ],
    'responses':{
      '200':{
        'description':'Setup Intent object',
        'schema':{
          'type':'object',
          'properties':{
            'setupIntents':{
              'type':'object',
              'properties':{
                'id':{'type':'string', 'example':'seti_1R4b8CC87z2txC5e1XCo0cUk'},
                'object':{'type':'string', 'example':'setup_intent'},
                'application':{'type':['string', 'null'], 'example':null},
                'automatic_payment_methods':{'type':['object', 'null'], 'example':null},
                'cancellation_reason':{'type':['string', 'null'], 'example':null},
                'client_secret':{'type':'string', 'example':'seti_1R4b8CC87z2txC5e1XCo0cUk_secret'},
                'created':{'type':'integer', 'example':1742446500},
                'customer':{'type':['string', 'null'], 'example':null},
                'description':{'type':['string', 'null'], 'example':null},
                'flow_directions':{'type':['string', 'null'], 'example':null},
                'last_setup_error':{'type':['object', 'null'], 'example':null},
                'latest_attempt':{'type':['string', 'null'], 'example':null},
                'livemode':{'type':'boolean', 'example':false},
                'mandate':{'type':['string', 'null'], 'example':null},
                'metadata':{'type':'object', 'example':{}},
                'next_action':{'type':['string', 'null'], 'example':null},
                'on_behalf_of':{'type':['string', 'null'], 'example':null},
                'payment_method':{'type':['string', 'null'], 'example':null},
                'payment_method_configuration_details':{'type':['object', 'null'], 'example':null},
                'payment_method_options':{
                  'type':'object',
                  'properties':{
                    'card':{
                      'type':'object',
                      'properties':{
                        'mandate_options':{'type':['object', 'null'], 'example':null},
                        'network':{'type':['string', 'null'], 'example':null},
                        'request_three_d_secure':{'type':'string', 'example':'automatic'}
                      }
                    }
                  }
                },
                'payment_method_types':{
                  'type':'array',
                  'items':{'type':'string'},
                  'example':['card']
                },
                'single_use_mandate':{'type':['string', 'null'], 'example':null},
                'status':{'type':'string', 'example':'requires_payment_method'},
                'usage':{'type':'string', 'example':'off_session'}
              }
            }
          }
        }
      },
      '400':{
        'description':'Bad Request',
        'schema':{
          'type':'object',
          'properties':{
            'error':{
              'type':'string',
              'example':'Credit card is already added and currently available'
            }
          }
        }
      },
      '500':internalServerResponse
    }
  }
};

module.exports = {createSetupIntentsAPIDocs};