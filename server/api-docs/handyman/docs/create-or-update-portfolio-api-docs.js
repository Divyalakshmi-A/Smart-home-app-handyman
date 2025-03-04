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
        'example':'1',
        'description':'The Portfolio id is a unique ID'
      },
      {
        'in':'formData',
        'name':'title',
        'type':'string',
        'example':'HVAC Service',
        'description':'Title for the portfolio.'
      },
      {
        'in':'formData',
        'name':'description',
        'type':'string',
        'example':'Installed premium oak flooring in a residential apartment.',
        'description':'Description about the portfolio.'
      },
      {
        'in':'formData',
        'name':'file_path',
        'type':'file',
        'description':'Upload the portfolio image or video (jpg,jpeg,png,mp4 only).'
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
              'example':'Handyman portfolio updated successfully. or Handyman portfolio added successfully.'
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