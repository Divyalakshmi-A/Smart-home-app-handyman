const handyman = require('../../services/handyman/get-handyman-info'); 
// Importing the handyman service which contains the logic to fetch handyman information

/**
 * Get Handyman Info
 * @param {request} req => HTTP request
 * @param {response} res => HTTP response.
 * @returns {response<JSON>} Handyman Info
 */
const getHandymanInfoAPI = async (req, res) => {
  try {
    
    // Extracting handyman_id from the request object
    const handyman_id = req?.handyman?.handyman_id;  

    // Fetching Handyman Info from the service layer
    const response = await handyman.getHandymanInfo(handyman_id);
    return res.status(200).json({...response}); 

  } catch (err) {
    if (err?.status) return res.status(err.status).json({'error':err.message}); 
    if (err?.message) return res.status(500).json({'error':err.message}); 
    return res.status(422).json({'error':err}); 
  
  }
};

module.exports = {getHandymanInfoAPI};
