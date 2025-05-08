const admin = require('../../services/admin/get-all-license-details');
const ajvMethod = require('../../services/common/ajv-validation');

const getAllLicenseDetailsApi = (req, res) => {
  try {

    // Get the handyman id, filterquery, selectquery, limit and sort from the query
    const {handyman_id, status, name, email_id, first_name, last_name, business_name, range_from, range_to, order_by, order_in} = req.query;

    // Pass the handyman id, filterquery, selectquery, limit and sort to the getAllLicenseDetails function
    const response = admin.getAllLicenseDetails(handyman_id, filterquery, selectquery, limit, sort);

    return res.status(200).json({...response});
  } catch (err) {
    if (err?.status) return res.status(err.status).json({'error':err.message});
    else if (err?.message) return res.status(500).json({'error':err.message});
    else return res.status(422).json({'error':err});
  }
};

module.exports = getAllLicenseDetailsApi;