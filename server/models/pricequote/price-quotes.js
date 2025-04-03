/**
 * Defines the Price Quote model using Sequelize.
 * @param {object} sequelize - The Sequelize instance.
 * @param {object} DataTypes - The Sequelize DataTypes.
 * @returns {object} - The defined Sequelize model for price quotes.
 */
const priceQuoteModel = (sequelize, DataTypes) => {
  const priceQuote = sequelize.define('priceQuote', {
    'quote_id':{
      'type':DataTypes.INTEGER,
      'primaryKey':true,
      'allowNull':false,
      'autoIncrement':true
    },
    'user_id':{
      'type':DataTypes.INTEGER,
      'allowNull':false
    },
    'category_id':{
      'type':DataTypes.INTEGER,
      'allowNull':false
    },
    'category':{
      'type':DataTypes.STRING,
      'allowNull':false
    },
    'description':{
      'type':DataTypes.TEXT,
      'allowNull':false
    },
    'status':{
      'type':DataTypes.ENUM('Pending', 'Quoted', 'Accepted', 'Rejected', 'Expired', 'Cancelled'),
      'allowNull':false
    },
    'address_id':{
      'type':DataTypes.INTEGER,
      'allowNull':false
    }
  }, {
    'tableName':'price_quote', 'timestamps':true
  });

  return priceQuote;
};

module.exports = {priceQuoteModel};