const handyman = require('../../services/handyman/get-space-documents');

const getSpaceDocumentsAPI = async (req, res) => {
  try {
    const handyman_id = req?.handyman?.handyman_id;
   
    const docsDetails = req.body;

    const response = await handyman.getSpaceDocuments(handyman_id, docsDetails);

    return res.status(200).json({...response});
  } catch (err) {
    if (err?.status) return res.status(err.status).json({'error':err.message});
    else if (err?.message) return res.status(500).json({'error':err.message});
    else return res.status(422).json({'error':err});
  }
};

module.exports = getSpaceDocumentsAPI;