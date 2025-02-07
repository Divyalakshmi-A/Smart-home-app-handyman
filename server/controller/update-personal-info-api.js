const handyman = require('../services/handyman/update-personal-info');
const ajvMethod = require('../services/common/ajv-validation');

const properties = {
  'first_name':{
    'title':'First Name',
    'type':'string',
    'examples':['livingston'],
    'pattern':'^([A-Z])[A-Za-z][A-Za-z ]{1,48}$',
    'minLength':3,
    'maxLength':50
  },
  'last_name':{
    'title':'Last Name',
    'type':'string',
    'examples':['Immanuvel'],
    'pattern':'^([A-Z])[A-Za-z ]{0,49}$',
    'minLength':1,
    'maxLength':50
  },
  'contact_number':{
    'title':'Contact Number',
    'type':'string',
    'examples':['9874561230'],
    'pattern':'^(\+1\s?)?(\(?\d{3}\)?[-.\s]?)?\d{3}[-.\s]?\d{4}$'
  },
  'alternate_contact_number':{
    'title':'Alternate Contact Number',
    'type':'string',
    'examples':['7896541230'],
    'pattern':'^(\+1\s?)?(\(?\d{3}\)?[-.\s]?)?\d{3}[-.\s]?\d{4}$'
  },
  'address_line1':{
    '$id':'#root/buildingAddress',
    'title':'Building Address',
    'type':'string',
    'default':'',
    'examples':['5/100 Main St'],
    'pattern':'^.{5,255}$',
    'minLength':5,
    'maxLength':255
  },
  'address_line2':{
    '$id':'#root/buildingAddress',
    'title':'Building Address',
    'type':'string',
    'default':'',
    'examples':['5/100 Main St'],
    'pattern':'^.{5,255}$',
    'minLength':5,
    'maxLength':255
  },
  'state':{
    '$id':'#root/state',
    'title':'State',
    'type':'string',
    'default':'',
    'examples':['California'],
    'pattern':'^(?! )[A-Za-z ]{2,40}$',
    'minLength':2,
    'maxLength':40
  },
  'city':{
    '$id':'#root/city',
    'title':'City',
    'type':'string',
    'default':'',
    'examples':['Los Angeles'],
    'pattern':'^(?! )[A-Za-z ]{2,40}$',
    'minLength':2,
    'maxLength':40
  },
  'postal_code':{
    '$id':'#root/postalCode',
    'title':'Postal Code',
    'type':'string',
    'default':'',
    'examples':['90001'],
    'pattern':'^[0-9]+$',
    'minLength':4,
    'maxLength':5
  },
  'country':{
    '$id':'#root/country',
    'title':'Country',
    'type':'string',
    'default':'',
    'examples':['US'],
    'pattern':'^[A-Z]{2}$'
  },
  'land_mark':{
    '$id':'#root/landMark',
    'title':'Landmark',
    'type':'string',
    'default':'',
    'examples':['Near Dominos pizza'],
    'pattern':'^.{0,255}$',
    'maxLength':255
  }
};

// Validation Schema
const bodyJSONSchema = {
  'title':'Root',
  'type':'object',
  'required':[
    'firstName', 'lastName', 'contactNumber', 
    'address_line1', 'state', 'city', 'postal_code', 'country'],
  'properties':properties,
  'additionalProperties':false
};

/**
 * Update handyman info API.
 * @param {request} req => HTTP request
 * @param {response} res => HTTP response.
 * @returns {Response<JSON>} message
 */
const updatePersonalInfoAPI = async(req, res) => {
  try {
    const handyman_id = req?.handyman?.handyman_id;

    const updatePersonalDetails = req.body;

    const file = {...req.files[0]};

    // Validate the request body using AJV and the defined JSON Schema
    ajvMethod.ajvValidation(updatePersonalDetails, bodyJSONSchema);
    
    // Call the function to update the handyman personal info
    const response = await handyman.updatePersonalInfo(handyman_id, file, updatePersonalDetails);

    return res.status(200).json({...response});
  } catch (error){
    if (error?.status) return res.status(error.status).json({'error':error.message});
    else if (error?.message) return res.status(500).json({'error':error.message});
    else return res.status(422).json({'error':error});
  }
};

module.exports = {updatePersonalInfoAPI};