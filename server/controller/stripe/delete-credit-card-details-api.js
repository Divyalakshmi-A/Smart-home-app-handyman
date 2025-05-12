const stripe = require('../../services/stripe/delete-credit-card-details');

/**
 * Delete credit card details for a specific handyman
 * @param {request} req => HTTP request
 * @param {response} res => HTTP response.
 * @returns {response<JSON>} It returns the success message
 */
const deleteCreditCardDetailsAPI = async (req, res) => {
  try {
    // Get the handyman id from the request
    const handyman_id = req?.handyman?.handyman_id;
    
    // Call the function to delete the credit card details
    const response = await stripe.deleteCreditCardDetails(handyman_id);
    
    return res.status(200).json({'message':response.message});
  } catch (err) {
    if (err?.status) return res.status(err.status).json({'error':err.message});
    else return res.status(500).json({'error':err.message});
  }
};

module.exports = {deleteCreditCardDetailsAPI};