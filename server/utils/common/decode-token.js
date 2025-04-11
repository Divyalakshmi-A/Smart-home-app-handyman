const jwt = require('jsonwebtoken');

/**
 * Decode a JWT token and return the decoded data.
 * 
 * @param {Object} headers 
 * @returns {Object} decoded token data
 */
const decodeToken = (headers) => {
  try {

    // Secret Key
    const SECRET_KEY = process.env.JWT_SECRET;

    // Accessing the authorization header from the request
    const authHeader = headers.authorization;

    if (!authHeader){
      const authError = new Error('Authorization header missing');
      authError.status = 401;
      authError.name = 'AuthorizationHeaderMissing';
      throw authError;
    }

    const token = authHeader.split(' ')[1];

    if (!token){
      const tokenMissingError = new Error('Token missing');
      tokenMissingError.status = 401;
      tokenMissingError.name = 'TokenMissing';
      throw tokenMissingError;
    }

    return jwt.verify(token, SECRET_KEY);
  } catch (error) {
    throw error;
  }
};

module.exports = {decodeToken};