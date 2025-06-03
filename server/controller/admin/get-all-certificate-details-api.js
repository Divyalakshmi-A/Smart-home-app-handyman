const ajvMethod = require('../../services/common/ajv-validation');
const admin = require('../../services/admin/get-all-certificate-details');

const properties = {
  'sort':{
    '$id':'#root/sort',
    'title':'sort',
    'type':'string',
    'examples':[['email_id', 'ASC'].toString()],
    'pattern':'^\\[\\["[a-zA-Z0-9_]+","(ASC|DESC)"\\](,\\["[a-zA-Z0-9_]+","(ASC|DESC)"\\])*\\]$'
  },
  'search':{
    '$id':'#root/search',
    'title':'search',
    'type':'string',
    'examples':['first_name', 'last_name', 'status', 'email_id', 'handyman_id', 'business_name'],
    'pattern':'^.{1,100}$'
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