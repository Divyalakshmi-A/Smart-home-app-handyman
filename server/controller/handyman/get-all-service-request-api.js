const handyman = require('../../services/handyman/get-all-service-request');

/**
 * Get All Service Request API
 * @param {request} req => HTTP request
 * @param {response} res => HTTP response.
 * @returns {response<JSON>} Service Request API
 */
const getAllServiceRequestAPI = async (req, res) => {
  try {
    const handyman_id = req?.handyman?.handyman_id;

    // Get all Service Request for Handyman
    const response = await handyman.getAllServiceRequest(handyman_id);

    return res.status(200).json({...response});
  } catch (err) {
    if (err?.status) return res.status(err.status).json({'error':err.message});
    else if (err?.message) return res.status(500).json({'error':err.message});
    else return res.status(422).json({'error':err});
  }
};

module.exports = {getAllServiceRequestAPI};