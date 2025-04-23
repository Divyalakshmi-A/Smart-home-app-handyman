const jwt = require('jsonwebtoken');

const common = require('../../services/common/forgot-password-change-password');
const ajvMethod = require('../../services/common/ajv-validation');

const properties = {
  'newPassword':{
    'title':'NewPassword',
    'type':'string',
    'default':'',
    'examples':[
      'Muthuram.7'
    ],
    'minLength':8,
    'maxLength':16,
    'pattern':'^[^\\s]{8,16}$'
  },
  'confirmPassword':{
    'title':'Confirmpassword',
    'type':'string',
    'default':'',
    'examples':[
      'Muthuram.7'
    ],
    'minLength':8,
    'maxLength':16,
    'pattern':'^[^\\s]{8,16}$'
  }
}; 

const bodyJSONSchema = {
  'title':'Root', 
  'type':'object',
  'required':['newPassword', 'confirmPassword'],
  'properties':properties,
  'additionalProperties':false 
};

/**
 * Forgot Password Change password API
 * 
 * @param {Request} req => HTTP request
 * @param {Response} res => HTTP response
 * @returns {response <JSON>} response => props - message  
 */
const forgotPasswordAPI = async(req, res) => {
  try {
    
    const authHeader= req.headers.authorization;
    const {newPassword, confirmPassword} = req.body;

    // Secret Key
    const SECRET_KEY = process.env.JWT_SECRET;

    if (!authHeader) return res.status(401).json({'error':'Authorization header missing'});
   
    // Extract token from Authorization header
    const token = authHeader.split(' ')[1];

    if (!token) return res.status(401).json({'error':'Token missing'});

    // Verify token
    const decodedData = jwt.verify(token, SECRET_KEY);

    const handyman_id = decodedData?.handyman_id;
    const is_OTPVerfied = decodedData?.is_OTPVerfied;

    if (!is_OTPVerfied) throw {'status':400, 'message':'Email is not verified'};
    
    // Ajv validation to prevent XSS attack and spam
    ajvMethod.ajvValidation(req.body, bodyJSONSchema);
     
    // Function to update password
    const response = await common.changePassword(handyman_id, newPassword, confirmPassword);
    
    return res.status(200).json({...response});
  } catch (error) {
    if (error?.status) return res.status(error.status).json({'error':error.message});
    else if (error?.message) return res.status(500).json({'error':error.message});
    else res.status(422).json({'error':error});
  }
};

module.exports = {forgotPasswordAPI};