const internalServerResponse = {
  'description':'Internal server error',
  'schema':{
    'type':'object',
    'properties':{
      'error':{
        'type':'string',
        'example':'Unexpected error happened'
      }
    }
  }
};

const validationErrorResponse = {
  'description':'Validation Error',
  'schema':{
    'type':'object',
    'properties':{
      'error':{
        'type':'array',
        'example':[
          {
            'instancePath':'',
            'schemaPath':'#/additionalProperties',
            'keyword':'additionalProperties',
            'params':{
              'additionalProperty':'test'
            },
            'message':'must NOT have additional properties'
          }
        ]
      }
    }
  }
};

module.exports = {
  internalServerResponse,
  validationErrorResponse
};