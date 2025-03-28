const ajv = require('../../services/common/ajv-validation');
const handyman = require('../../services/handyman/delete-portfolio');

// Validation Schema
const properties = {
  'portfolio_id':{
    '$id':'#root/portfolio_id', 
    'title':'Portfolio_id', 
    'type':'string',
    'examples':['1'],
    'pattern':'^[0-9]+$'
  }
};

const paramJSONSchema = {
  'title':'Root',
  'type':'object',
  'required':['portfolio_id'],
  'properties':properties,
  'additionalProperties':false
};

/**
 * Delete Portfolio API
 * This endpoint deletes a specific portfolio based on the provided request parameters.
 * @param {Request} req - The request object containing portfolio ID and other relevant data.
 * @param {Response} res - The response object used to send back the result.
 * @returns {JSON} - A JSON response with a success or failure message.
 */
const deletePortfolioAPI = async (req, res) => {
  try {
    const {portfolio_id} = req.params;
    const handyman_id = req.handyman?.handyman_id;
    
    // Sending data to AJV validation
    ajv.ajvValidation(req.params, paramJSONSchema);

    // This function handles both database record deletion and associated file removal
    const response = await handyman.deletePortfolio(portfolio_id, handyman_id);

    return res.status(200).json({'message':response.message});
  } catch (error) {
    if (error?.status) return res.status(error.status).json({'error':error.message});
    else if (error?.message) return res.status(500).json({'error':error.message});
    else return res.status(422).json({'error':error});
  }
};

module.exports = {deletePortfolioAPI};
