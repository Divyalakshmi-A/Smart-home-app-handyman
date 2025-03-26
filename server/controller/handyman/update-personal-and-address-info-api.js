const handyman = require('../../services/handyman/update-personal-and-address-info');
const ajvMethod = require('../../services/common/ajv-validation');

const properties = {
  'first_name':{
    'title':'First Name',
    'type':'string',
    'examples':['Divya'],
    'pattern':'^[A-Za-z][A-Za-z ]{1,49}$',
    'minLength':1,
    'maxLength':50
  },
  'last_name':{
    'title':'Last Name',
    'type':'string',
    'examples':['A'],
    'pattern':'^[A-Za-z][A-Za-z ]{0,49}$',
    'minLength':1,
    'maxLength':50
  },
  'contact_number':{
    'title':'Contact Number',
    'type':'string',
    'examples':['+1 123-456-7890'],
    'pattern':'^(\\+1\\s?)?(\\(?\\d{3}\\)?[-.\\s]?)?\\d{3}[-.\\s]?\\d{4}$'
  },
  'alternate_contact_number':{
    'title':'Alternate Contact Number',
    'oneOf':[
      {'type':'string', 'pattern':'^(\\+1\\s?)?(\\(?\\d{3}\\)?[-.\\s]?)?\\d{3}[-.\\s]?\\d{4}$'},
      {'type':'string', 'enum':['']},
      {'type':'null'}
    ],
    'examples':['+1 123-456-7890']
  },
  'type':{
    'title':'type',
    'type':'string',
    'examples':['Individual'],
    'enum':['Individual', 'Business']
  },
  'business_name':{
    'title':'Business Name',
    'type':'string',
    'examples':['Handy Solutions'],
    'pattern':'^[A-Za-z][A-Za-z., -]{1,49}$',
    'minLength':1,
    'maxLength':50
  },
  'business_type':{
    'title':'Last Name',
    'type':'string',
    'examples':['LLC'],
    'enum':['LLC', 'Sole proprietorship', 'S-CORP', 'C-CORP']
  },
  'referral_code':{
    'title':'Referral Code',
    'type':['string', 'null'],
    'examples':['1E4FT5']
  },
  'about_me':{
    'title':'about me',
    'type':'string',
    'examples':['Experienced handyman specializing in repairs, maintenance, and smart home device installations, delivering reliable and efficient service for homes and businesses.'],
    'minLength':3,
    'maxLength':255
  },
  'address_line1':{
    'title':'Address Line1',
    'type':'string',
    'examples':['5/100 Main St'],
    'pattern':'^.{5,255}$',
    'minLength':5,
    'maxLength':255
  },
  'address_line2':{
    'title':'Address Line2',
    'type':['string', 'null'],
    'examples':['5/100 Main St'],
    'pattern':'^.{0,255}$',
    'minLength':0,
    'maxLength':255
  },
  'state':{
    'title':'State',
    'type':'string',
    'examples':['California'],
    'pattern':'^(?! )[A-Za-z ]{2,40}$',
    'minLength':2,
    'maxLength':40
  },
  'city':{
    'title':'City',
    'type':'string',
    'examples':['Los Angeles'],
    'pattern':'^(?! )[\\p{L}\'’‘ʻ\\-\\.\\s]{2,50}$',
    'minLength':2,
    'maxLength':40
  },
  'postal_code':{
    'title':'Postal Code',
    'type':'string',
    'examples':['90001'],
    'pattern':'^[0-9]+$',
    'minLength':4,
    'maxLength':5
  },
  'country':{
    'title':'Country',
    'type':'string',
    'examples':['US'],
    'pattern':'^(?! )[A-Za-z ]{2,40}$',
    'minLength':2,
    'maxLength':40
  },
  'land_mark':{
    'title':'Landmark',
    'type':['string', 'null'],
    'examples':['Near Dominos Pizza'],
    'maxLength':255
  },
  'year_of_experience':{
    '$id':'#root/yearsOfExperience',
    'title':'yearsOfExperience',
    'type':'string',
    'default':'',
    'examples':['1'],
    'pattern':'^[0-9]+$',
    'minLength':1,
    'maxLength':3
  },
  'file':{
    '$id':'#root/file',
    'type':'object',
    'required':['fieldname', 'originalname', 'encoding', 'mimetype', 'buffer', 'size'],
    'additionalProperties':false,
    'properties':{
      'fieldname':{
        '$id':'#root/file/fieldname',
        'type':'string'
      },
      'originalname':{
        '$id':'#root/file/originalname',
        'type':'string'
      },
      'encoding':{
        '$id':'#root/file/encoding',
        'type':'string'
      },
      'mimetype':{
        '$id':'#root/file/mimetype',
        'type':'string',
        'enum':['image/jpeg', 'image/png', 'image/jpg']
      },
      'size':{
        '$id':'#root/file/size',
        'type':'integer'
      },
      'buffer':{
        '$id':'#root/file/buffer',
        'type':'object',
        'properties':{
          'type':{
            'type':'string',
            'const':'Buffer'
          },
          'data':{
            'type':'array',
            'items':{
              'type':'integer'
            }
          }
        }
      }
    }
  }
};

const bodyJSONSchema = {
  'title':'Root',
  'type':'object',
  'required':['about_me', 'type', 'contact_number', 'address_line1', 'state', 'city', 'postal_code', 'country', 'year_of_experience'],
  'properties':properties,
  'additionalProperties':false
};

/**
 * Update handyman info API.
 * @param {request} req => HTTP request
 * @param {response} res => HTTP response.
 * @returns {Response<JSON>} message
 */
const updatePersonalAndAddressInfoAPI = async (req, res) => {
  try {
    const handyman_id = req?.handyman?.handyman_id;

    const updatePersonalDetails = req.body;

    const existingHandymanInfo = req.handyman;

    const file = req.files?.[0] || null;

    // Limit the number of files to be uploaded
    if (req.files?.length > 1) throw {'message':'Limit exceeded. Only one profile picture can be uploaded', 'status':400};

    // If file is not present, remove it from validation to avoid errors
    const validationData = {...updatePersonalDetails};

    if (file) validationData.file = file;

    // Validate the request body using AJV and the defined JSON Schema
    ajvMethod.ajvValidation(validationData, bodyJSONSchema);

    // Call the function to update the handyman personal info
    const response = await handyman.updatePersonalAndAddressInfo(handyman_id, updatePersonalDetails, file, existingHandymanInfo);

    return res.status(200).json({...response});
  } catch (error) {
    if (error?.status) return res.status(error.status).json({'error':error.message});
    else if (error?.message) return res.status(500).json({'error':error.message});
    else return res.status(422).json({'error':error});
  }
};

module.exports = {updatePersonalAndAddressInfoAPI};