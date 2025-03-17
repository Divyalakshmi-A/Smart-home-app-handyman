const InsuranceTypeProps = {
  'insurance_type_id':{
    'type':'integer',
    'required':true,
    'example':1
  },
  'insurance_type':{
    'type':'string',
    'required':true,
    'example':'General Liability'
  }
};

const InsuranceTypeSchema = {
  'InsuranceType':{
    'type':'object',
    'properties':{
      ...InsuranceTypeProps
    },
    'required':['insurance_type_id', 'insurance_type']
  }
};

module.exports = {InsuranceTypeSchema, InsuranceTypeProps};
