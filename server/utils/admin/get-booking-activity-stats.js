const model = require('../../models/db-connection');

const getPaymentMethodStats = async() => {
  try {
    // Initialize db models.
    const db = await model.initializeModels();
    
  } catch (err){
    // eslint-disable-next-line no-console
    console.error('Error fetching booking stats:', err);
    throw err;
  }
};

module.exports = {getPaymentMethodStats};