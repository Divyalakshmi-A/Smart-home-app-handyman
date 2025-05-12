const LicenseTypeProps = {
  'license_type_id':{
    'type':'integer',
    'required':true,
    'example':1
  },
  'license_type':{
    'type':'string',
    'required':true,
    'example':'Plumbing',
    'minLength':3,
    'maxLength':255
  }
};

const LicenseTypeSchema = {
  'LicenseType':{
    'type':'object',
    'properties':{
      ...LicenseTypeProps
    },
    'required':['license_type_id', 'license_type']
  }
};

module.exports = {LicenseTypeSchema, LicenseTypeProps};