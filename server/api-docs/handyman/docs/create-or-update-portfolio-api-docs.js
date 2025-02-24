const {internalServerResponse, validationErrorResponse} = require('../../common-responses');

const createOrUpdatePortfolioAPIDocs = {
  'put':{
    'tags':['Handyman'],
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
        'description':'Upload the portfolio image (jpg,jpeg,png,mp4 only).'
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
      '400':{
        'description':'Bad response',
        'schema':{
          'type':'object',
          'properties':{
            'message':{
              'type':'string',
              'example':'Only JPG, JPEG, PNG and MP4 files are allowed'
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