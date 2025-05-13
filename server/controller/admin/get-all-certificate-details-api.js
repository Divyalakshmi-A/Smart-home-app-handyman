const ajvMethod = require('../../services/common/ajv-validation');
const admin = require('../../services/admin/get-all-certificate-details');

const properties = {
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
  },
  'select':{
    '$id':'#root/select',
    'title':'select',
    'type':'string',
    'examples':[[
      'email_id', 'handyman_id', 'first_name', 'last_name', 'business_name', 'status'
    ].toString()],
    'pattern':'^\\["[a-zA-Z0-9_]+"(,"[a-zA-Z0-9_]+")*\\]$'
  },
  'search':{
    '$id':'#root/search',
    'title':'search',
    'type':'string',
    'examples':['first_name', 'last_name', 'status', 'email_id', 'handyman_id'
    ],
    'pattern':'^.{1,100}$'
  },
  'status':{
    '$id':'#root/status',
    'title':'status',
    'type':'string',
    'examples':[['Pending', 'Approved', 'Rejected', 'Reviewed'].toString()],
    'pattern':'^\\["[a-zA-Z0-9_]+"(,"[a-zA-Z0-9_]+")*\\]$'
  }
};

const queryDataJSONSchema = {
  'title':'Root',
  'type':'object',
  'properties':properties,
  'additionalProperties':false
};

/**
 * Get all handyman certificate information from database
 * 
 * @param {Request} req 
 * @param {Response} res 
 * @returns {Response<JSON>} response props => handyman certificate data
 */
const getAllCertificateDetailsAPI = async (req, res) => {
  try {
    // AJV validation
    ajvMethod.ajvValidation(req.query, queryDataJSONSchema);

    // Get handyman certificate info with/without using additional filter options
    const response = await admin.getAllCertificateDetails(req.query);
    
    return res.status(200).json({...response});
  } catch (error) {
    if (error?.status) return res.status(error?.status).json({'error':error?.message});
    else if (error?.message) return res.status(500).json({'error':error?.message});
    else return res.status(422).json({'error':error});
  }
};

module.exports = {getAllCertificateDetailsAPI};