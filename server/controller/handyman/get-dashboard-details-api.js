const handyman = require('../../services/handyman/get-dashboard-details');

const getDashboardDetailsAPI = async (req, res) => {
  try {
    const handyman_id = req?.handyman?.handyman_id;
    

    const response = await handyman.getDashboardDetails(handyman_id);

    return res.status(200).json({...response});
  } catch (err) {
    if (err?.status) {
      return res.status(err.status).json({'error':err.message});
    }
    if (err?.message) {
      return res.status(500).json({'error':err.message});
    }
    return res.status(422).json({'error':'Unexpected error occurred'});
  }
};

module.exports = {getDashboardDetailsAPI};
