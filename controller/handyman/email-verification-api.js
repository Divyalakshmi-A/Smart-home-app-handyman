const verify = require('../../services/handyman/verify-otp');
const ajvMethod = require('../../services/handyman/ajv-validation');

const properties = {
  'token':{
    'title':'Token',
    'type':'string',
    'examples':['eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiJVU0VSMDE0IiwidXNlclZlcmlmaWNhdGlvblN0YXR1cyI6Ik5vdCB2ZXJpZmllZCIsIm90cCI6IiQyYSQwNiRWR3V0dU0zelBHNkpLZGhobWxNazN1Tnl3R2tZYlZvZ2xudVFnSGlFN3psUWs2ME1PY1dLNiIsImlhdCI6MTY5MjE1OTU1MX0.-VbNI_9dJ4yX_NPFdJG0yGn2ncIBFGFscrI1EYO6fAQ']
  },
  'otp':{
    'title':'Otp',
    'type':'integer',
    'minLength':4,
    'maxLength':4,
    'examples':[1245]
  }
};

const bodyJSONSchema = {
  'title':'Root',
  'type':'object',
  'required':['otp', 'token'],
  'properties':properties,
  'additionalProperties':false
};

/**
 * Verify the emailId API
 * @param {request} req => HTTP request
 * @param {response} res => HTTP response
 * @returns {JSON} response => props - message and token
 */
const emailVerificationAPI = async (req, res) => {
  try {
    const {otp, token} = req.body;

    // Ajv validation to prevent XSS attack and spam
    ajvMethod.ajvValidation(req.body, bodyJSONSchema);

    // Function call for verify the emailId
    const response = await verify.verifyEmailId(otp, token);

    res.status(200).json({...response});

  } catch (error) {
    if (error?.status) return res.status(error.status).json({'error':error.message});
    else if (error?.message) return res.status(500).json({'error':error.message});
    else res.status(422).json({'error':error});
  }
};

module.exports = {
  emailVerificationAPI
};
