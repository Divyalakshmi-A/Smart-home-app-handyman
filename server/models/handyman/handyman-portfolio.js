/**
 * Defines the HandymanPortfolio model using Sequelize.
 * @param {object} sequelize - The Sequelize instance.
 * @param {object} DataTypes - The Sequelize DataTypes.
 * @returns {object} - The defined Sequelize model for handyman portfolio.
 */
const handymanPortfolioModel = (sequelize, DataTypes) => {
  const HandymanPortfolio = sequelize.define('HandymanPortfolio', {
    'portfolio_id':{
      'type':DataTypes.INTEGER,
      'primaryKey':true,
      'allowNull':false,
      'autoIncrement':true
    },
    'handyman_id':{
      'type':DataTypes.INTEGER,
      'allowNull':false
    },
    'title':{
      'type':DataTypes.STRING,
      'allowNull':false
    },
    'description':{
      'type':DataTypes.STRING,
      'allowNull':true
    },
    'file_path':{
      'type':DataTypes.STRING,
      'allowNull':true
    }
  }, {
    'tableName':'handyman_portfolio', 'timestamps':true});

  return HandymanPortfolio;
};

module.exports = {handymanPortfolioModel};