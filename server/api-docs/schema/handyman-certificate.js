const {HandymanInfoProps} = require('./handyman-info');

const HandymanCertificateProps = {
  'certificate_id':{
    'type':'integer',
    'required':true,
    'example':1
  },
  'handyman_id':HandymanInfoProps['handyman_id'],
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
  'reviewed_status':{
    'type':'string',
    'required':true,
    'example':'Pending',
    'enum':['Pending', 'Approved', 'Rejected', 'Reviewed']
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
      'reviewed_status'
    ]
  }
};

module.exports = {HandymanCertificateSchema, HandymanCertificateProps};
