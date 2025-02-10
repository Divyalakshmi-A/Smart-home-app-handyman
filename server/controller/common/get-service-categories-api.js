const common = require('../../services/common/get-service-category');

/**
 * Get all service category API
 * @param {request} req => HTTP request
 * @param {response} res => HTTP response
 * @returns {response <JSON>} Service Category API
 */
const getServiceCategoriesAPI = async (req, res) => {
  try {
    const response = await common.getServiceCategories();

    res.status(200).json({...response});
  } catch (error) {
    if (error?.status) return res.status(error.status).json({'error':error.message});
    else return res.status(500).json({'error':error.message});
  }
};

module.exports = {getServiceCategoriesAPI};