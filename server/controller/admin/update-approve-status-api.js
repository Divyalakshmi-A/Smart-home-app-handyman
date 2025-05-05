const ajvMethod = require('../../services/common/ajv-validation');
const handyman = require('../../services/admin/update-approve-status');

// Validation schemas
const properties = {
  'handyman_id':{
    'title':'Handyman ID',
    'type':'string',
    'examples':['1'],
    'pattern':'^[0-9]+$'
  },
  'type':{
    'title':'Type',
    'type':'string',
    'examples':['Certificate'],
    'enum':['License', 'Certificate', 'Profile']
  }
};
const bodyJSONSchema = {
  'type':'object',
  'properties':properties,
  'required':['handyman_id', 'type'],
  'additionalProperties':false
};
const updateApproveStatus = async (req, res) => {
  try {
    const handyman_id = req.params?.handyman_id;
    const {type}= req.body;

    // Validate both parts separately
    ajvMethod.ajvValidation({...req.body, handyman_id}, bodyJSONSchema);

    const response = await handyman.updateApproveStatus(handyman_id, type);

    return res.status(200).json({...response});
  } catch (err) {
    if (err?.status) return res.status(err.status).json({'error':err.message});
    else if (err?.message) return res.status(500).json({'error':err.message});
    else return res.status(422).json({'error':err});
  }
};

module.exports = {updateApproveStatus};
