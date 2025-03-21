const ajvMethod = require('../../services/common/ajv-validation');
const handyman = require('../../services/handyman/create-or-update-availability');

const properties = {
  'work_id':{
    '$id':'#root/work_id', 
    'title':'Work_id', 
    'type':['integer', 'null'],
    'examples':[1],
    'default':0
  },
  'day_of_week':{
    '$id':'#root/day_of_week', 
    'title':'Day_of_week', 
    'type':'string',
    'enum':['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    'default':'',
    'examples':['Sunday']
  },
  'start_time':{
    '$id':'#root/start_time', 
    'title':'Start_time', 
    'type':'string',
    'default':'',
    'examples':['08:00:00'],
    'pattern':'^(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d$'
  },
  'end_time':{
    '$id':'#root/end_time', 
    'title':'End_time', 
    'type':'string',
    'default':'',
    'examples':['17:00:00'],
    'pattern':'^(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d$'
  },
  'is_deleted':{
    '$id':'#root/is_deleted', 
    'title':'Is_deleted', 
    'type':'boolean',
    'examples':[true],
    'default':true
  }
};

/**
 * One of schemas must be valid for each object. 
 * Case 1 - The first option requires 'work_id', 'day_of_week', 'start_time', and 'end_time'.
 * 'is_deleted' property must be false for this option.
 * Case 2 - The second option requires 'work_id' and 'is_deleted'.  
 * 'day_of_week', 'start_time', and 'end_time' must not be present in this option.
 * Reference link for this https://ajv.js.org/
 */
const bodyJsonSchema = {
  'type':'object',
  'required':['availability'],
  'properties':{
    'availability':{
      'type':'array',
      'items':{
        'type':'object',
        'properties':properties,
        'oneOf':[
          {
            'required':['work_id', 'day_of_week', 'start_time', 'end_time'],
            'properties':{
              'is_deleted':{'const':false}
            }
          },
          {
            'required':['work_id', 'is_deleted'],
            'properties':{
              'day_of_week':{'not':{}},
              'start_time':{'not':{}},
              'end_time':{'not':{}},
              'is_deleted':{'const':true}
            }
          }
        ],
        'additionalProperties':false
      },
      'minItems':1
    }
  },
  'additionalProperties':false
};

/**
 * Create or Update handyman availability API.
 * @param {request} req => HTTP request
 * @param {response} res => HTTP response.
 * @returns {Response<JSON>} message
 */
const createOrUpdateAvailabilityAPI = async (req, res) => {
  try {
    const handyman_id = req?.handyman?.handyman_id;

    const {availability} = req.body;

    // Validate the input body
    ajvMethod.ajvValidation(req.body, bodyJsonSchema);

    // Create or Update handyman availability.
    const response = await handyman.createOrUpdateAvailability(handyman_id, availability);

    return res.status(200).json({...response});
  } catch (err) {
    if (err?.status) return res.status(err.status).json({'error':err.message});
    else if (err?.message) return res.status(500).json({'error':err.message});
    else return res.status(422).json({'error':err});
  }
};

module.exports = {createOrUpdateAvailabilityAPI};