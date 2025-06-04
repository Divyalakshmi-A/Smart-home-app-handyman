const handyman = require('../../services/handyman/get-lead-charge');

/**
 * Get Lead Charge
 * 
 * @param {request} req => HTTP request
 * @param {response} res => HTTP response
 * @returns {response<JSON>} Lead Charge info
 */
const getLeadChargeAPI = async (req, res) => {
  try {
    // Call the function to fetch the lead charge value set by the admin
    const response = await handyman.getLeadCharge();

    return res.status(200).json({...response});
  } catch (err) {
    if (err?.status) return res.status(err.status).json({'error':err.message || err.error || 'An unexpected error occurred.'});
    else return res.status(500).json({'error':err.message || err.error || 'An unexpected error occurred.'});
  }
};

module.exports={getLeadChargeAPI};