const stripe = require('../../services/stripe/update-credit-card-flag');

/**
 * Update credit card availability.
 * @param {Request} req - HTTP request
 * @param {Response} res - HTTP response.
 * @returns {Response<JSON>} Response message
 */
const updateCreditCardFlag = async (req, res) => {
  try {
    // Get the handyman id from the request
    const handyman_id = req?.handyman?.handyman_id;
    
    // Passing the handyman id to the update credit card availability
    const response = await stripe.updateCreditCardFlag(handyman_id);

    return res.status(200).json({...response});
  } catch (err) {
    if (err?.status) return res.status(err.status).json({'error':err.message});
    else return res.status(500).json({'error':err.message});
  }
};

module.exports = {updateCreditCardFlag};