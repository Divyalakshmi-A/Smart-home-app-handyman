const {internalServerResponse, validationErrorResponse} = require('../../common-responses');

const createOrUpdatePortfolioAPIDocs = {
  'put':{
    'tags':['Handyman'],
    'summary':'Create or Update Handyman Portfolio.',
    'description':'API to Create or Update handyman portfolio details.',
    'produces':['application/json'],
    'consumes':['multipart/form-data'],
    'parameters':[
      {
        'name':'Authorization',
        'in':'header',
        'required':true,
        'description':'Bearer token for authorization',
        'schema':{
          'type':'String',
          'example':'Bearer <token>'
        }
      },
      {
        'in':'formData',
        'name':'portfolio_id',
        'type':'integer',
        'description':'Portfolio ID (required for updating an existing portfolio).',
        'example':1
      },
      {
        'in':'formData',
        'name':'title',
        'type':'string',
        'description':'Title of the portfolio.',
        'example':'HVAC Service'
      },
      {
        'in':'formData',
        'name':'description',
        'type':'string',
        'description':'Description of the portfolio.',
        'example':'Installed premium oak flooring in a residential apartment.'
      },
      {
        'in':'formData',
        'name':'removedMediaIds[]',
        'type':'array',
        'description':'Array of media IDs to be removed.',
        'items':{
          'type':'string', 
          'example':'1'
        }
      },
      {
        'in':'formData',
        'name':'file',
        'type':'array',
        'description':'Upload portfolio images or videos (Allowed: jpg, jpeg, png, mp4). Max 10 files.',
        'items':{
          'type':'file'
        }
      }
    ],
    'responses':{
      '200':{
        'description':'Success Message',
        'schema':{
          'type':'object',
          'properties':{
            'error':{
              'type':'string',
              'example':'Portfolio updated successfully. or Portfolio created successfully.'
            }
          }
        }
      },
      '400':{
        'description':'Bad response',
        'schema':{
          'type':'object',
          'properties':{
            'error':{
              'type':'string',
              'example':'No changes to update. || At least one portfolio file is required. || File limit exceeded. Maximum 10 files are allowed. || Invalid portfolio media IDs provided.'
            }
          }
        }
      },
      '500':internalServerResponse,
      '422':validationErrorResponse
    }
  }
};

module.exports = {createOrUpdatePortfolioAPIDocs};