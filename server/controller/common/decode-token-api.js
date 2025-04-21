const service = require('../../services/common/decode-token-service');

/**
 * Decode and verify the JWT token from the request headers
 * and the end user details from the database.
 * 
 * @param {Request} req 
 * @param {Response} res 
 * @returns {Promise<Response>} send success/error response to the client
 */
const decodeTokenAPI = async (req, res) => {

  try {

    // decode and verify the token
    const response = await service.decodeTokenService(req.headers);
    
    return res.status(200).json({...response});
  } catch (error) {
    if (error?.status) return res.status(error?.status).json({'error':error?.message});
    else return res.status(500).json({'error':error});
  }
};

module.exports = {decodeTokenAPI};