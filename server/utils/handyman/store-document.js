const space = require('../../services/space/space-put-object');

const storeGovernmentIdDocuments = async(handymanfileDetails, db, transaction) => {
  const idProofDocuments = handymanfileDetails.filter((file) => file.fieldname === 'govtIdProof');

  if (idProofDocuments) {
    const filPath = await space.putObjectInSpace(idProofDocuments, 'handyman/documents/government-id-proof')
    console.log(storeInBucket);

    await db.handymanIdentiy.create ({

    })

  } else throw {'message' :'Govt ID proof is mandatory', 'status':404};
}

module.exports = {storeGovernmentIdDocuments}