const {internalServerResponse, validationErrorResponse} = require('../../common-responses');

const updateServiceBookingStatusAPIDocs = {
  'put':{
    'tags':['Handyman'],
    'description':'API to update handyman personal info',
    'summary':'Update Service Booking Status.',
    'produces':['application/json'],
    'consumes':['application/json'],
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
        'name':'booking_id',
        'in':'query',
        'description':'Unique ID of the service booking',
        'type':'string',
        'required':true
      },
      {
        'in':'body',
        'name':'body',
        'description':'Status of service booking and comment. Comment is required only if the status is "Rejected" or "Cancelled" ',
        'schema':{
          'type':'object',
          'properties':{
            'status':{
              'type':'string',
              'required':true,
              'enum':['Rejected', 'Accepted', 'Cancelled']
            },
            'comment':{
              'type':'string',
              'required':false,
              'example':'I\'m not available'
            }
          }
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
              'example':'Service booking accepted succesffully || Service booking has been successfully rejected || Service booking has been successfully cancelled'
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
              'example':'Service booking cannot be accepted. || Service booking cannot be rejected. || Service booking cannot be canceled. || Service booking is expired || Failed to Accept service booking || Failed to cancel service booking || Failed to reject service booking'
            }
          }
        }
      },
      '404':{
        'description':'Invalid Request',
        'schema':{
          'type':'object',
          'properties':{
            'error':{
              'type':'string',
              'example':'Invalid booking id || This service booking is not for you || Please add comment for rejecting booking || please add comment for cancelling booking'
            }
          }
        }
      },
      '500':internalServerResponse,
      '422':validationErrorResponse
    }
  }
};

module.exports = {updateServiceBookingStatusAPIDocs};