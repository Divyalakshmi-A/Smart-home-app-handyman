const jwt = require('jsonwebtoken');

const admin = require('../utils/admin/get-admin-info-by-id');

/**
 * Middleware to validate JWT token and check handyman existence in the database
 * @param {request} req - HTTP request
 * @param {response} res - HTTP response
 * @param {function} next - Express middleware next function
 */
const verifyAdminToken = async (req, res, next) => {
  
  // Secret Key
  const SECRET_KEY = process.env.JWT_SECRET;

  const authHeader = req.headers.authorization;

  if (!authHeader) return res.status(401).json({'error':'Authorization header missing'});

  const token = authHeader.split(' ')[1];

  if (!token) return res.status(401).json({'error':'Token missing'});

  try {

    // Verify token
    const decodedData = jwt.verify(token, SECRET_KEY);

    if (decodedData?.role !== 'Admin') return res.status(401).json({'error':'Unauthorized access'});

    // Check if admin data exists in the database
    const adminDetail = admin.getAdminInfoById(decodedData?.admin_id, decodedData?.email_id);

    if (!adminDetail) return res.status(401).json({'error':'Unauthorized access'});

    // Pass the admin details to the request
    req.admin = adminDetail;

    next();
  } catch (err) {
    return res.status(500).json({'error':err});
  }
};

module.exports = {verifyAdminToken};