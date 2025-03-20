const {internalServerResponse, validationErrorResponse} = require('../../common-responses');

/**
 * Get Credit Card Details API swagger document
 */
const getCreditCardDetailsAPIDocs = {
  'tags':['Handyman'],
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
              'id':{'type':'string', 'example':'card_1R1lnYC87z2txC5eHEa7CZeU'},
              'object':{'type':'string', 'example':'card'},
              'address_country':{'type':'string', 'example':'US'},
              'address_line1':{'type':'string', 'example':'123 Main Street'},
              'address_line2':{'type':'string', 'example':'Suite 123'}, 
              'address_state':{'type':'string', 'example':'CA'},
              'address_zip':{'type':'string', 'example':'90001'},
              'address_city':{'type':'string', 'example':'Los Angeles'},
              'brand':{'type':'string', 'example':'Visa'},
              'country':{'type':'string', 'example':'US'},
              'customer':{'type':'string', 'example':'cus_Rvd3AOnUUvT7pd'},
              'cvc_check':{'type':'string', 'example':'pass'},
              'exp_month':{'type':'integer', 'example':3},
              'exp_year':{'type':'integer', 'example':2026},
              'fingerprint':{'type':'string', 'example':'hik7mFcTOo1KCwI5'},
              'funding':{'type':'string', 'example':'credit'},
              'last4':{'type':'string', 'example':'4242'},
              'regulated_status':{'type':'string', 'example':'unregulated'},
              'wallet':{'type':['string', 'null'], 'example':null}
            }
          }
        }
      }
    },
    '422':validationErrorResponse,
    '500':internalServerResponse
  }
};

module.exports = {getCreditCardDetailsAPIDocs};
