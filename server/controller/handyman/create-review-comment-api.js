const ajvMethod = require('../../services/common/ajv-validation');
const handyman = require('../../services/handyman/create-review-comment');

const properties = {
  'handyman_id':{
    '$id':'#root/handyman_id',
    'title':'Handyman_id',
    'type':'string',
    'examples':[3],
    'pattern':'^[0-9]+$'
  },
  'comment':{
    '$id':'#root/comment',
    'title':'Comment',
    'type':'string',
    'default':'',
    'examples':[
      'I\'m not available'
    ],
    'pattern':'^(?!\\s)[\\S\\s]{2,253}(?<!\\s)$',
    'minLength':3,
    'maxLength':255
  },
  'type':{
    '$id':'#root/type',
    'title':'Type',
    'type':'string',
    'enum':['Profile', 'Certificate', 'License'],
    'examples':['Profile']
  }
};

const bodyJSONSchema = {
  'title':'Root',
  'type':'object',
  'required':['handyman_id', 'comment', 'type'],
  'properties':properties,
  'additionalProperties':false
};

/**
 * Create a review comment and update the status
 * @param {Request} req - HTTP request
 * @param {Response} res - HTTP response
 * @returns {Response<JSON>} Response message
 */
const  createReviewComment = async(req, res) => {
  try {
    // Get the handyman id from the request
    const handyman_id = req.params?.handyman_id;

    // Get the comment and type from the request
    const {comment, type} = req.body;

    // Validate the request body using AJV and the defined JSON Schema
    ajvMethod.ajvValidation({...req.body, handyman_id}, bodyJSONSchema);

    // Call the function to create a review comment
    const response = await handyman.createReviewComment(handyman_id, comment, type);

    return res.status(200).json({'message':response.message});
  } catch (error) {
    if (error?.status) return res.status(error.status).json({'error':error.message});
    else if (error?.message) return res.status(500).json({'error':error.message});
    else return res.status(422).json({'error':error});
  }
};

module.exports = {createReviewComment};