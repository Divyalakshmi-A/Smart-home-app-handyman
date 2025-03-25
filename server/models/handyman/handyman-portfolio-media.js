/**
 * Defines the portfolio media model using Sequelize.
 * @param {object} sequelize - The Sequelize instance.
 * @param {object} DataTypes - The Sequelize DataTypes.
 * @returns {object} - The defined Sequelize model for portfolio media model.
 */
const portfolioMediaModel = (sequelize, DataTypes) => {
  const portfolioMedia = sequelize.define('portfolioMedia', {
    'portfolio_media_id':{
      'type':DataTypes.INTEGER,
      'primaryKey':true,
      'allowNull':false,
      'autoIncrement':true
    },
    'portfolio_id':{
      'type':DataTypes.INTEGER,
      'allowNull':false
    },
    'file_path':{
      'type':DataTypes.STRING, 
      'allowNull':false
    }
  }, {
    'tableName':'handyman_portfolio_media',
    'timestamps':true
  });

  return portfolioMedia;
};

module.exports = {portfolioMediaModel};