const common = require('../../services/common/get-service-category');

/**
 * Get all service category API
 * @param {request} req => HTTP request
 * @param {response} res => HTTP response
 * @returns {response <JSON>} Service Category API
 */
const getServiceCategoryAPI = async (req, res) => {
  try {
    const response = await common.getServiceCategory();

    res.status(200).json({...response});
  } catch (error) {
    if (error?.status) return res.status(error.status).json({'error':error.message});
    else if (error?.message) return res.status(500).json({'error':error.message});
    else res.status(422).json({'error':error});
  }
};

module.exports = {getServiceCategoryAPI};