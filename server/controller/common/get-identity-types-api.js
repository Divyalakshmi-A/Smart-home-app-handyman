const common = require('../../services/common/get-identity-type');
const ajv = require('../../services/common/ajv-validation');

const properties = {
  'type':{
    'title':'Type',
    'type':'string',
    'examples':['Business', 'Individual'],
    'enum':['Business', 'Individual']
  }
};

const reqJsonSchema = {
  'title':'Root',
  'type':'object', 
  'required':['type'], 
  'properties':properties,
  'additionalProperties':false
};

/**
 * Get All government identity type API
 * @param {request} req => HTTP request
 * @param {response} res => HTTP response
 * @returns {response <JSON>} Government Identity Type Details
 */
const getIdentityTypesAPI = async (req, res) => {
  try {
    const {type} = req.query;

    // Ajv validation to prevent XSS attack and spam
    ajv.ajvValidation(req.query, reqJsonSchema);

    const response = await common.getIdentityTypes(type);

    return res.status(200).json(response);
  } catch (error) {
    const status = error?.status || 500;
    return res.status(status).json({'error':error.message || 'Internal Server Error'});
  }
};

module.exports = {getIdentityTypesAPI};
