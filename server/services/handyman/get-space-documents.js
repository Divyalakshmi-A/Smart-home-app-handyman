const dbmodel = require('../../models/db-connection');
const space = require('../../services/space/space-get-object');

const getSpaceDocuments = async (handyman_id, type, Id) => {
  try {
    const db = await dbmodel.initializeModels();

    switch (type) {
    case 'insurance':
      const insuranceDetails = await db.handymanInsurance.findOne({
        'attributes':['liability_proof_path'],
        'where':{
          'insurance_id':Id,
          'handyman_id':handyman_id
        }
      });
      if (!insuranceDetails) throw {'status':404, 'message':'Insurance details not found'};
      const result = await space.getObjectFromSpace(insuranceDetails?.liability_proof_path);
      return {'insurance':result};
    case 'license': 
      const licenseDetails = await db.handymanLicense.findOne({
        'attributes':['license_file_path'],
        'where':{
          'license_id':Id,
          'handyman_id':handyman_id
        }
      });
      let license = null;
      if (!licenseDetails) throw {'status':404, 'message':'License details not found'};
      license = await space.getObjectFromSpace(licenseDetails?.license_file_path);
      const pdf = licenseDetails?.license_file_path.split('.')[1];
      if (pdf === 'pdf') {
        license = `data:application/pdf;base64,${buffer}`;  
      }  
      return {'license':license};
    case 'certificate':
      const certificate = await db.handymanCertificate.findOne({
        // Only retrieve certificate_file_path attribute
        'attributes':['certificate_file_path'], 
        'where':{
          // Ensure certificate belongs to handyman
          'certificate_id':Id,
          'handyman_id':handyman_id
        }
      });
      if (!certificate) throw {'status':404, 'message':'Certificate not found'};
      const certificateFile = await space.getObjectFromSpace(certificate?.certificate_file_path);
      return {'certificate':certificateFile};
    case 'identity':
      const identityDetails = await db.handymanInfo.findOne({
        'where':{'handyman_id':handyman_id},
        'attributes':['status', 'type'],
        'include':[
          {
            'model':db.handymanIdentity,
            'as':'identityDetails',
            'where':{'identity_id':Id},
            'attributes':['file_path']
          }
        ]
      });
      let identity = null;
      if (!identityDetails) throw {'status':404, 'message':'Identity details not found'};
      identity = await space.getObjectFromSpace(identityDetails?.identityDetails?.file_path);
      const identityFile = identityDetails?.identityDetails?.file_path.split('.')[1];
      if (identityFile === 'pdf') {
        identity = `data:application/pdf;base64,${identity}`;
      }
      return {'identity':identity};
    default:
      return {'status':400, 'message':'Invalid document type'};
    }

  } catch (error) {
    throw error;
  }
};

module.exports = {getSpaceDocuments};
