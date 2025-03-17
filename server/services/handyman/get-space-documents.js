const dbmodel = require('../../models/db-connection');


const getSpaceDocuments = async (handyman_id, docsDetails) => {
  try {
    const db = await dbmodel.initializeModels();

    if (docsDetails?.type === 'license') {
      const licenseDetails = await db.handymanLicense.findOne({
        'attributes':['license_file_path'],
        'where':{
          'license_id':docsDetails?.id,
          'handyman_id':handyman_id
        }
      });
      if (!licenseDetails) throw {'status':404, 'message':'License details not found'};
      return licenseDetails?.license_file_path;
    } else if (docsDetails?.type === 'certificate') {
      const certificateDetails = await db.handymanCertificate.findOne({
        'attributes':['certificate_file_path'],
        'where':{
          'certificate_id':docsDetails?.id,
          'handyman_id':handyman_id
        }
      });
      if (!certificateDetails) throw {'status':404, 'message':'Certificate details not found'};
      return certificateDetails?.certificate_file_path;
    } else if (docsDetails?.type === 'insurance') {
      const insuranceDetails = await db.handymanInsurance.findOne({
        'attributes':['liability_proof_path'],
        'where':{
          'insurance_id':docsDetails?.id,
          'handyman_id':handyman_id
        }
      });
      if (!insuranceDetails) throw {'status':404, 'message':'Insurance details not found'};
      return insuranceDetails?.liability_proof_path;
    } else if (docsDetails?.type === 'identity') {
      const handymanDetails = await db.handymanInfo.findOne({
        'where':{'handyman_id':handyman_id},
        'attributes':['status', 'type'],
        'include':[
          {
            'model':db.handymanIdentity,
            'as':'identityDetails',
            'where':{'identity_id':identity_id},
            'attributes':['identity_type_id', 'identity_number', 'file_path']
          }
        ]
      });
      if (!handymanDetails) throw {'status':404, 'message':'Handyman details not found'};
      return handymanDetails?.identityDetails?.file_path;
    }
  
  } catch (error) {
    throw error;
  }
};

module.exports = getSpaceDocuments;
