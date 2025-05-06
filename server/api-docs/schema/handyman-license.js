const {HandymanInfoProps} = require('./handyman-info');
const {LicenseTypeProps} = require('./handyman-license-type');

const HandymanLicenseProps = {
  'license_id':{
    'type':'integer',
    'required':true,
    'example':1
  },
  'handyman_id':HandymanInfoProps['handyman_id'],
  'license_number':{
    'type':'string',
    'required':true,
    'example':'LIC123456'
  },
  'license_type_id':LicenseTypeProps['license_type_id'],
  'license_issued_date':{
    'type':'string',
    'format':'date',
    'required':true,
    'example':'2023-01-01'
  },
  'license_expiry_date':{
    'type':'string',
    'format':'date',
    'required':true,
    'example':'2030-01-01'
  },
  'license_file_path':{
    'type':'string',
    'required':true,
    'example':'/uploads/licenses/license.pdf'
  },
  'reviewed_status':{
    'type':'string',
    'enum':['Pending', 'Approved', 'Rejected', 'Reviewed'],
    'required':true,
    'example':'Approved'
  },
  'rejection_comment':{
    'type':'string',
    'required':false,
    'example':'Missing required details'
  }
};

const HandymanLicenseSchema = {
  'HandymanLicense':{
    'type':'object',
    'properties':{
      ...HandymanLicenseProps
    },
    'required':[
      'license_id',
      'handyman_id',
      'license_number',
      'license_type_id',
      'license_issued_date',
      'license_expiry_date',
      'license_file_path',
      'reviewed_status'
    ]
  }
};

module.exports = {HandymanLicenseSchema, HandymanLicenseProps};
