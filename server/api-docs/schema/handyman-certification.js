const {HandymanInfoProps} = require('./handyman-info');


const HandymanCertificateProps = {
  'certificate_id':{
    'type':'integer',
    'required':true,
    'example':1
  },
  'handyman_id':{
    'type':HandymanInfoProps['handyman_id'].type,
    'required':HandymanInfoProps['handyman_id'].required,
    'example':HandymanInfoProps['handyman_id'].example
  },
  'certification_type_id':{
    'type':'integer',
    'required':true,
    'example':5
  },
  'certification_number':{
    'type':'string',
    'required':true,
    'example':'CERT-2024-XYZ'
  },
  'certificate_issued_date':{
    'type':'string',
    'format':'date',
    'required':true,
    'example':'2024-01-15'
  },
  'certificate_expiry_date':{
    'type':'string',
    'format':'date',
    'required':true,
    'example':'2026-01-15'
  },
  'certificate_file_path':{
    'type':'string',
    'required':true,
    'example':'/uploads/certificates/cert-2024-xyz.pdf'
  },
  'is_verified':{
    'type':'boolean',
    'required':true,
    'example':false
  },
  'comment':{
    'type':'string',
    'required':false,
    'example':'Pending verification'
  }
};

const HandymanCertificateSchema = {
  'HandymanCertificate':{
    'type':'object',
    'properties':{
      ...HandymanCertificateProps
    },
    'required':[
      'certificate_id',
      'handyman_id',
      'certification_type_id',
      'certification_number',
      'certificate_issued_date',
      'certificate_expiry_date',
      'certificate_file_path',
      'is_verified'
    ]
  }
};

module.exports = {HandymanCertificateSchema, HandymanCertificateProps};
