const admin = require('../../services/admin/get-all-license-details');
const ajvMethod = require('../../services/common/ajv-validation');

const properties = {
  'handyman_id':{
    'title':'Handyman ID',
    'type':['string', 'number'],
    'examples':['1', 48],
    'pattern':'^[0-9]+$'
  },
  'filterquery':{
    'title':'Filter Query',
    'type':'string',
    'examples':[['status', 'first_name', 'last_name', 'business_name', 'email_id'].toString()],
    'pattern':'^\\["[a-zA-Z0-9_]+"(,"[a-zA-Z0-9_]+")*\\]$'
  },
  'selectquery':{
    'title':'Select Query',
    'type':'string',
    'examples':[['email_id', 'first_name', 'last_name', 'business_name'].toString()],
    'pattern':'^\\["[a-zA-Z0-9_]+"(,"[a-zA-Z0-9_]+")*\\]$'
  },
  'top':{
    '$id':'#root/top',
    'title':'top',
    'type':'string',
    'examples':[100],
    'pattern':'^[0-9]+$'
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
    'pattern':'^\\[\\["[a-zA-Z0-9_]+","(ASC|DESC)"\\](,\\["[a-zA-Z0-9_]+","(ASC|DESC)"\\])*\\]$'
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
const getAllLicenseDetailsApi = async(req, res) => {
  console.log('GetAll', req);
  
  try {

    // Get the handyman id, filterquery, selectquery, limit and sort from the query
    const {handyman_id, filterquery, selectquery, limit, top, sort} = req.query;

    console.log(typeof(handyman_id), handyman_id, 'handyman_id');

    // Validate the input body against the defined schema
    ajvMethod.ajvValidation(req.query, queryDataJSONSchema);

    // Pass the handyman id, filterquery, selectquery, limit and sort to the getAllLicenseDetails function
    const response = admin.getAllLicenseDetails(handyman_id, filterquery, selectquery, limit, top, sort);

    return res.status(200).json({...response});
  } catch (err) {
    if (err?.status) return res.status(err.status).json({'error':err.message});
    else if (err?.message) return res.status(500).json({'error':err.message});
    else return res.status(422).json({'error':err});
  }
};

module.exports = {getAllLicenseDetailsApi};