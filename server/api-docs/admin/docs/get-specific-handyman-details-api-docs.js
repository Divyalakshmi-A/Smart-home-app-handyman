const {internalServerResponse, validationErrorResponse} = require('../../common-responses');

const getSpecificHandymanDetailsAPIDocs = {
  'get':{
    'tags':['Admin'],
    'summary':'Get Specific Handyman Details',
    'description':'API to fetch detailed information of a specific handyman, including basic info, addresses, services, certifications, portfolio, insurance details, and more.',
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
      },
      {
        'name':'handyman_id',
        'in':'path',
        'required':true,
        'description':'ID of the handyman whose details are to be fetched',
        'schema':{
          'type':'integer',
          'example':1
        }
      }
    ],
    'responses':{
      '200':{
        'description':'Successful response with handyman details',
        'schema':{
          'type':'object',
          'properties':{
            'handymanDetails':{
              'type':'object',
              'properties':{
                'basicInfo':{
                  'type':'object',
                  'properties':{
                    'handyman_id':{'type':'integer', 'example':1},
                    'first_name':{'type':'string', 'example':'John'},
                    'last_name':{'type':'string', 'example':'Doe'},
                    'email':{'type':'string', 'example':'john.doe@example.com'},
                    'phone':{'type':'string', 'example':'+1234567890'},
                    'status':{'type':'string', 'example':'Approved'}
                  }
                },
                'address':{'type':'array', 'items':{'type':'object'}, 'example':[]},
                'languageProficiency':{'type':'array', 'items':{'type':'object'}, 'example':[]},
                'identityDetails':{'type':'object', 'example':null},
                'serviceDetails':{'type':'array', 'items':{'type':'object'}, 'example':[]},
                'serviceArea':{'type':'array', 'items':{'type':'object'}, 'example':[]},
                'reviewHistory':{'type':'array', 'items':{'type':'object'}, 'example':[]},
                'workHours':{'type':'array', 'items':{'type':'object'}, 'example':[]},
                'certificateDetails':{'type':'array', 'items':{'type':'object'}, 'example':[]},
                'portfolio':{'type':'array', 'items':{'type':'object'}, 'example':[]},
                'insuranceDetails':{'type':'array', 'items':{'type':'object'}, 'example':[]},
                'pricing':{'type':'array', 'items':{'type':'object'}, 'example':[]},
                'workPreference':{'type':'object', 'example':null},
                'licenseDetails':{'type':'array', 'items':{'type':'object'}, 'example':[]},
                'creditDetails':{'type':'object', 'example':null}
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
              'example':'Invalid handyman ID'
            }
          }
        }
      },
      '404':{
        'description':'Handyman Not Found',
        'schema':{
          'type':'object',
          'properties':{
            'message':{
              'type':'string',
              'example':'Handyman not found'
            }
          }
        }
      },
      '422':validationErrorResponse,
      '500':internalServerResponse
    }
  }
};

module.exports = {getSpecificHandymanDetailsAPIDocs};