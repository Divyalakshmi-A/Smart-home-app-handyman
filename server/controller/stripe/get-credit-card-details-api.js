const stripe = require('../../services/stripe/get-credit-card-details');

/**
 * Get Credit Card Details API
 * @param {request} req => HTTP request
 * @param {response} res => HTTP response.
 * @returns {response<JSON>} It returns the credit card details it contains id , address, city, state, zip, country, customer exp_year, wallet etc .. 
 */
const getCreditCardDetailsAPI = async (req, res) => {
  try {
    // Get the customer id from the request
    const customer_id = req?.customer?.customer_id;

    // Passing the customer id to the credit card details query
    const response = await stripe.getCreditCardDetails(customer_id);

    return res.status(200).json({...response});
  } catch (err) {
    if (err?.status) return res.status(err.status).json({'error':err.message});
    else return res.status(500).json({'error':err.message});
  }
};

module.exports = {getCreditCardDetailsAPI};