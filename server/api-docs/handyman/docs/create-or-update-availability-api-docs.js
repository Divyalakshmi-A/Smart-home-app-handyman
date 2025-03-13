const {internalServerResponse, validationErrorResponse} = require('../../common-responses');

const createOrUpdateAvailabilityAPIDocs = {
  'put':{
    'tags':['Availability'],
    'summary':'Create or Update Availability',
    'description':'API to Create or Update availability details.',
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
        'name':'Availability Details',
        'in':'body',
        'description':'Required fields are day_of_week, start_time, and end_time. Use work_id for updates and also use is_deleted for deletion. ',
        'required':true,
        'schema':{
          'type':'object',
          'properties':{
            'availability':{
              'type':'array',
              'items':{
                'type':'object',
                'properties':{
                  'work_id':{
                    'type':'number',
                    'example':25
                  },
                  'day_of_week':{
                    'type':'string',
                    'example':'Friday'
                  },
                  'start_time':{
                    'type':'string',
                    'format':'time',
                    'example':'10:00:00'
                  },
                  'end_time':{
                    'type':'string',
                    'format':'time',
                    'example':'19:00:00'
                  },
                  'is_deleted':{
                    'type':'boolean',
                    'example':true
                  }
                },
                'required':['day_of_week', 'start_time', 'end_time']
              }
            }
          },
          'required':['availability']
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
              'example':'Availability details updated successfully.'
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
              'example':'Duplicate entry found. (OR) Availability for sunday already exists. (OR) Start time must be earlier than end time. (OR) No changes to update. '
            }
          }
        }
      },
      '500':internalServerResponse,
      '422':validationErrorResponse
    }
  }
};

module.exports = {createOrUpdateAvailabilityAPIDocs};