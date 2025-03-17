// const {internalServerResponse, validationErrorResponse} = require('../../common-responses');

// const createOrUpdateAvailabilityAPIDocs = {
//   'put':{
//     'tags':['Handyman'],
//     'summary':'Create or Update Availability',
//     'description':'API to Create or Update availability details.',
//     'produces':['application/json'],
//     'consumes':['application/json'],
//     'parameters':[
//       {
//         'name':'Authorization',
//         'in':'header',
//         'required':true,
//         'description':'Bearer token for authorization',
//         'schema':{
//           'type':'string',
//           'example':'Bearer <token>'
//         }
//       },
//       {
//         'name':'Availability Details',
//         'in':'body',
//         'description':'Required fields are day_of_week, start_time, and end_time. Use work_id for updates and also use is_deleted for deletion. ',
//         'required':true,
//         'schema':{
//           'type':'object',
//           'properties':{
//             'availability':{
//               'type':'array',
//               'items':{
//                 'type':'object',
//                 'properties':{
//                   'work_id':{
//                     'type':'number',
//                     'example':25
//                   },
//                   'day_of_week':{
//                     'type':'string',
//                     'example':'Friday'
//                   },
//                   'start_time':{
//                     'type':'string',
//                     'format':'time',
//                     'example':'10:00:00'
//                   },
//                   'end_time':{
//                     'type':'string',
//                     'format':'time',
//                     'example':'19:00:00'
//                   },
//                   'is_deleted':{
//                     'type':'boolean',
//                     'example':true
//                   }
//                 },
//                 'required':['day_of_week', 'start_time', 'end_time']
//               }
//             }
//           },
//           'required':['availability']
//         }
//       }
//     ],
//     'responses':{
//       '200':{
//         'description':'Success Message',
//         'schema':{
//           'type':'object',
//           'properties':{
//             'message':{
//               'type':'string',
//               'example':'Availability details updated successfully.'
//             }
//           }
//         }
//       },
//       '400':{
//         'description':'Bad request error',
//         'schema':{
//           'type':'object',
//           'properties':{
//             'message':{
//               'type':'string',
//               'example':'Duplicate entry found. (OR) Availability for sunday already exists. (OR) Start time must be earlier than end time. (OR) No changes to update. '
//             }
//           }
//         }
//       },
//       '500':internalServerResponse,
//       '422':validationErrorResponse
//     }
//   }
// };

// module.exports = {createOrUpdateAvailabilityAPIDocs};
const {internalServerResponse, validationErrorResponse} = require('../../common-responses');

const createOrUpdateAvailabilityAPIDocs = {
  'put':{
    'tags':['Handyman'],
    'summary':'Create or Update Availability',
    'description':'API to Create, Update, or Delete availability details for a handyman.',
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
        'description':'Use "day_of_week", "start_time", and "end_time" for new availability. Use "work_id" for updates and "is_deleted" for deletions.',
        'required':true,
        'schema':{
          'type':'object',
          'properties':{
            'availability':{
              'type':'array',
              'items':{
                'type':'object',
                'oneOf':[
                  {
                    'required':['work_id', 'day_of_week', 'start_time', 'end_time'],
                    'properties':{
                      'work_id':{
                        'type':['number', 'null'],
                        'example':35,
                        'description':'Existing work ID for updates, null for new entries'
                      },
                      'day_of_week':{
                        'type':'string',
                        'enum':['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
                        'example':'Sunday'
                      },
                      'start_time':{
                        'type':'string',
                        'format':'time',
                        'example':'11:00:00'
                      },
                      'end_time':{
                        'type':'string',
                        'format':'time',
                        'example':'19:00:00'
                      },
                      'is_deleted':{
                        'type':'boolean',
                        'example':false,
                        'description':'Must be false or omitted for new entries'
                      }
                    }
                  },
                  {
                    'required':['work_id', 'is_deleted'],
                    'properties':{
                      'work_id':{
                        'type':'number',
                        'example':38,
                        'description':'ID of the work slot to be deleted'
                      },
                      'is_deleted':{
                        'type':'boolean',
                        'example':true,
                        'description':'Set to true to delete the work slot'
                      }
                    }
                  }
                ]
              },
              'minItems':1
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
              'example':'Duplicate entry found. (OR) Availability for Sunday already exists. (OR) Start time must be earlier than end time. (OR) No changes to update.'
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