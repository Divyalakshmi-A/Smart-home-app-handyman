const admin = require('../../services/admin/get-all-license-details');
const ajvMethod = require('../../services/common/ajv-validation');

const properties = {
  'search':{
    'title':'Filter Query',
    'type':'string',
    'examples':['john'],
    'minLength':1,
    'maxLength':50,
    'pattern':'^[a-zA-Z0-9_\\s@.]*$' 
  },
  'sort':{
    '$id':'#root/sort',
    'title':'sort',
    'type':'string',
    'examples':[['email_id', 'ASC'].toString()],
    'pattern':'^\\[\\["[a-zA-Z_]+","(ASC|DESC)"\\](,\\["[a-zA-Z_]+","(ASC|DESC)"\\])*\\]$'
  },
  'status':{
    '$id':'#root/status',
    'title':'status',
    'type':'string',
    'enum':['Pending', 'Approved', 'Rejected', 'Reviewed'],
    'examples':['Pending', 'Approved', 'Rejected', 'Reviewed']
  }
};

const queryDataJSONSchema = {
  'title':'Root',
  'type':'object',
  'properties':properties,
  'additionalProperties':false
};

/**
 * Get all license details according to the admin input
 * @param {Request} req 
 * @param {Response} res 
 * @returns {Response<JSON>} Returns the license details
 */
const getAllLicenseDetailsAPI = async(req, res) => {  
  try {

    // Validate the input body against the defined schema
    ajvMethod.ajvValidation(req.query, queryDataJSONSchema);

    // Pass the handyman id, filter, and sort to the getAllLicenseDetails function
    const response = await admin.getAllLicenseDetails(req.query);

    return res.status(200).json({...response});
  } catch (err) {
    if (err?.status) return res.status(err.status).json({'error':err.message});
    else if (err?.message) return res.status(500).json({'error':err.message});
    else return res.status(422).json({'error':err});
  }
};


module.exports = {getAllLicenseDetailsAPI};