/**
 * Defines the HandymanQuote model using Sequelize.
 * @param {object} sequelize - The Sequelize instance.
 * @param {object} DataTypes - The Sequelize DataTypes.
 * @returns {object} - The defined Sequelize model for handyman quote.
 */
const handymanQuotesModel = (sequelize, DataTypes) => {
  const HandymanQuotes = sequelize.define('HandymanQuotes', {
    'quote_response_id':{
      'type':DataTypes.INTEGER,
      'primaryKey':true,
      'allowNull':false,
      'autoIncrement':true
    },
    'quote_id':{
      'type':DataTypes.INTEGER,
      'allowNull':false
    },
    'handyman_id':{
      'type':DataTypes.INTEGER,
      'allowNull':false
    },
    'status':{
      'type':DataTypes.ENUM('Pending', 'Quoted', 'Accepted', 'Rejected', 'Expired', 'Cancelled'),
      'allowNull':false
    },
    'duration':{
      'type':DataTypes.DECIMAL,
      'allowNull':false
    },
    'price_per_hour':{
      'type':DataTypes.DECIMAL,
      'allowNull':false
    },
    'total_cost':{
      'type':DataTypes.DECIMAL,
      'allowNull':true
    },
    'tax':{
      'type':DataTypes.DECIMAL,
      'allowNull':true
    },
    'valid_until':{
      'type':DataTypes.DATEONLY,
      'allowNull':false
    },
    'description':{
      'type':DataTypes.STRING,
      'allowNull':false
    }
  }, {
    'tableName':'handyman_quotes_response', 'timestamps':true});

  return HandymanQuotes;
};

module.exports = {handymanQuotesModel};