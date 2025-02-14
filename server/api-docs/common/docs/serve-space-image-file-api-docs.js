const {internalServerResponse, validationErrorResponse} = require('../../common-responses');

const serveSpaceImageFileAPIDocs = {
  'get':{
    'tags':['Space'],
    'summary':'Fetch an image from Space storage',
    'description':'API to retrieve an image from Space storage based on the provided URL parameter.',
    'produces':['image/png', 'image/jpeg', 'application/json'],
    'parameters':[
      {
        'name':'url',
        'in':'query',
        'description':'URL path of the image within the Space storage. Must match the predefined pattern.',
        'required':true,
        'type':'string',
        'example':'space-root-folder/handyman/services/sample-image.png'
      }
    ],
    'responses':{
      '200':{
        'description':'Successful response with the image buffer'
      },
      '422':validationErrorResponse,
      '500':internalServerResponse
    }
  }
};

module.exports = {
  serveSpaceImageFileAPIDocs
};
