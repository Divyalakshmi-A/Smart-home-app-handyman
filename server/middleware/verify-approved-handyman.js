const jwt = require('jsonwebtoken');

const handyman = require('../utils/handyman/get-handyman-detail-by-id');

/**
 * Middleware to validate JWT token and check handyman existence in the database
 * @param {request} req - HTTP request
 * @param {response} res - HTTP response
 * @param {function} next - Express middleware next function
 */
const verifyApprovedHandyman = async (req, res, next) => {
  // Secret Key
  const SECRET_KEY = process.env.JWT_SECRET;

  const authHeader = req.headers.authorization;

  if (!authHeader) return res.status(401).json({'error':'Authorization header missing'});

  const token = authHeader.split(' ')[1];

  if (!token) return res.status(401).json({'error':'Token missing'});

  try {

    // Verify token
    const decodedData = jwt.verify(token, SECRET_KEY);

    // Check if user is a valid Handyman with required credentials
    if (decodedData?.role !== 'Handyman' || !decodedData?.handyman_id || !decodedData?.email_id) return res.status(403).json({'error':'Unauthorized access'});

    // Check if the handyman exists and is verified
    const handymanDetail = await handyman.getHandymanInfoById(decodedData?.handyman_id, decodedData?.email_id);
    
    if (!handymanDetail) return res.status(403).json({'error':'Unauthorized access'});
    
    // Check if handyman is verified
    if (!handymanDetail.is_verified) return res.status(403).json({'error':'Your account is not verified yet'});

    // Check approval status
    if (handymanDetail.status !== 'Approved') return res.status(403).json({'error':'Your account is not approved yet. Access is restricted to approved users only.'});

    // Attach handyman details to request
    req.handyman = handymanDetail;

    next();
  } catch (err) {
    return res.status(500).json({'error':err});
  }
};

module.exports = {verifyApprovedHandyman};