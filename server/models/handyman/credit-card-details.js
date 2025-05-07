/**
 * Defines the CreditCardDetails model using Sequelize.
 * @param {object} sequelize - The Sequelize instance.
 * @param {object} DataTypes - The Sequelize DataTypes.
 * @returns {object} - The defined Sequelize model for credit card details.
 */
const creditCardDetailsModel = (sequelize, DataTypes) => {
  const CreditCardDetails = sequelize.define('CreditCardDetails', {
    'credit_card_id':{
      'type':DataTypes.INTEGER,
      'primaryKey':true,
      'allowNull':false,
      'autoIncrement':true
    },
    'handyman_id':{
      'type':DataTypes.INTEGER,
      'allowNull':false
    },
    'customer_id':{
      'type':DataTypes.STRING,
      'allowNull':false
    },
    'is_available':{
      'type':DataTypes.BOOLEAN,
      'allowNull':false,
      'defaultValue':false
    }
  }, {
    'tableName':'credit_card_details',
    'timestamps':true
  });

  return CreditCardDetails;
};

module.exports = {creditCardDetailsModel};