const handyman = require('../../services/handyman/get-credit-card-details');

/**
 * Get Credit Card Details API
 * @param {request} req => HTTP request
 * @param {response} res => HTTP response.
 * @returns {response<JSON>} It returns the credit card details it contains id , address, city, state, zip, country, customer exp_year, wallet etc .. 
 */
const getCreditCardDetailsAPI = async (req, res) => {
  try {
    // Get the handyman id from the request
    const handyman_id = req?.handyman?.handyman_id;

    // Passing the handyman id to the credit card details query
    const response = await handyman.getCreditCardDetails(handyman_id);

    return res.status(200).json({...response});
  } catch (err) {
    if (err?.status) return res.status(err.status).json({'error':err.message});
    else if (err?.message) return res.status(500).json({'error':err.message});
    else return res.status(422).json({'error':err});
  }
};

module.exports = {getCreditCardDetailsAPI};