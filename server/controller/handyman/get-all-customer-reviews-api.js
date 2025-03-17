const handyman = require('../../services/handyman/get-all-customer-reviews');

/**
 * Get All Customer Review API
 * @param {request} req => HTTP request
 * @param {response} res => HTTP response.
 * @returns {response<JSON>} It returns the array of customer reviews details it contains userfirstname, userlastname, review, rating, category, service_id, createdAt and updatedAt
 */
const getAllCustomerReviewsAPI = async(req, res) => {
  try {

    // Get the handyman id from the request
    const handyman_id = req?.handyman?.handyman_id;

    // Passing the handyman id to the customer review query
    const response = await handyman.getAllCustomerReviews(handyman_id);
    return res.status(200).json({...response});
  } catch (err){
    if (err?.status) return res.status(err.status).json({'error':err.message});
    else if (err?.message) return res.status(500).json({'error':err.message});
    else return res.status(422).json({'error':err});
  }
};

module.exports = {getAllCustomerReviewsAPI};

