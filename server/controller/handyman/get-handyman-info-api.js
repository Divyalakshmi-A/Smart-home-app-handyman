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

    // Validating if handyman_id exists
    if (!handyman_id) {
      return res.status(400).json({'error':'Handyman ID is required'}); 
      // Sending a 400 Bad Request response if handyman_id is missing
    }

    // Fetching Handyman Info from the service layer
    const response = await handyman.getHandymanInfo(handyman_id);
   
    return res.status(200).json({...response}); 
    // Sending a 200 OK response with handyman details
  } catch (err) {
    // Handling errors based on the available information in the error object
    if (err?.status) return res.status(err.status).json({'error':err.message}); 
    // If an error contains a status, send it with the message
    
    if (err?.message) return res.status(500).json({'error':err.message}); 
    // If an error contains only a message, return 500 Internal Server Error
    
    return res.status(422).json({'error':err}); 
    // If error type is unknown, return 422 Unprocessable Entity
  }
};

module.exports = {getHandymanInfoAPI};
