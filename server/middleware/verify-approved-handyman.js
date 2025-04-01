const jwt = require('jsonwebtoken');

const model = require('../models/db-connection');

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
    const db = await model.initializeModels();

    // Verify token
    const decodedData = jwt.verify(token, SECRET_KEY);

    // Check if the handyman exists and is verified
    const handymanDetail = await db.handymanInfo.findOne({
      'attributes':['handyman_id', 'email_id', 'status', 'is_verified'],
      'where':{
        'handyman_id':decodedData.handyman_id,
        'email_id':decodedData.email_id,
        'is_verified':true
      }
    });

    if (!handymanDetail) return res.status(404).json({'error':'Handyman not found'});
    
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