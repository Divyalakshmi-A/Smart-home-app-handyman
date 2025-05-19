const admin = require('../../services/admin/get-all-license-details');
const ajvMethod = require('../../services/common/ajv-validation');

const properties = {
  'handyman_id':{
    'title':'Handyman ID',
    'type':['string', 'number'],
    'examples':['1', 48],
    'pattern':'^[0-9]+$'
  },
  'filter':{
    'title':'Filter Query',
    'type':'string',
    'examples':['john'],
    'minLength':1,
    'maxLength':50,
    'pattern':'^[a-zA-Z0-9_\\s@.]*$' 
  },
  'select':{
    'title':'Select Query',
    'type':'string',
    'examples':[['email_id', 'first_name', 'last_name', 'business_name'].toString()],
    'enum':['email_id', 'first_name', 'last_name', 'business_name'],
    'pattern':'^\\["[a-zA-Z_]+"(,"[a-zA-Z_]+")*\\]$'
  },
  'limit':{
    '$id':'#root/limit',
    'title':'limit',
    'type':'string',
    'examples':[['1', '20'].toString()],
    'pattern':'^\\["[0-9]+"(,"[0-9]+")*\\]$'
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
    'examples':['Pending', 'Approved', 'Rejected', 'Reviewed'],
    'pattern':'^[a-zA-Z_]+$'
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

    // Get the handyman id, filter, select, limit and sort from the query
    const {handyman_id, filter, select, limit, sort, status} = req.query;

    // Validate the input body against the defined schema
    ajvMethod.ajvValidation(req.query, queryDataJSONSchema);

    // Pass the handyman id, filter, select, limit and sort to the getAllLicenseDetails function
    const response = await admin.getAllLicenseDetails(handyman_id, filter, select, limit, sort, status);

    return res.status(200).json({...response});
  } catch (err) {
    if (err?.status) return res.status(err.status).json({'error':err.message});
    else if (err?.message) return res.status(500).json({'error':err.message});
    else return res.status(422).json({'error':err});
  }
};


module.exports = {getAllLicenseDetailsAPI};