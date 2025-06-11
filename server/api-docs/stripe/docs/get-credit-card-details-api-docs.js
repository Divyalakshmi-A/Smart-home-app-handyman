const {internalServerResponse} = require('../../common-responses');

/**
 * Get Credit Card Details API swagger document
 */
const getCreditCardDetailsAPIDocs = {
  'tags':['Stripe'],
  'summary':'Get Handyman Credit Card Details',
  'description':'Fetches credit card details for a specific handyman using the handyman ID.',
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
      'description':'Successful Response',
      'schema':{
        'type':'object',
        'properties':{
          'creditCardDetails':{
            'type':'object',
            'properties':{
              'brand':{'type':'string', 'example':'visa'},
              'card_holder_name':{'type':'string', 'example':'Jhone Doe'},
              'display_brand':{'type':'string', 'example':'visa'},
              'country':{'type':'string', 'example':'US'},
              'postal_code':{'type':'string', 'example':'90001'},
              'exp_month':{'type':'integer', 'example':5},
              'exp_year':{'type':'integer', 'example':2025},
              'fingerprint':{'type':'string', 'example':'hik7mFcTOo1KCwI5'},
              'funding':{'type':'string', 'example':'credit'},
              'last4':{'type':'string', 'example':'4242'},
              'regulated_status':{'type':'string', 'example':'unregulated'},
              'wallet':{'type':['string', 'null'], 'example':null},
              'checks':{
                'type':'object',
                'properties':{
                  'address_line1_check':{'type':['string', 'null'], 'example':null},
                  'address_postal_code_check':{'type':['string', 'null'], 'example':null},
                  'cvc_check':{'type':'string', 'example':'pass'}
                }
              },
              'networks':{
                'type':'object',
                'properties':{
                  'available':{
                    'type':'array',
                    'items':{'type':'string'},
                    'example':['visa']
                  },
                  'preferred':{'type':['string', 'null'], 'example':null}
                }
              },
              'three_d_secure_usage':{
                'type':'object',
                'properties':{
                  'supported':{'type':'boolean', 'example':true}
                }
              },
              'generated_from':{'type':['object', 'null'], 'example':null}
            }
          }
        }
      }
    },
    '500':internalServerResponse
  }
};

module.exports = {getCreditCardDetailsAPIDocs};
