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
    'name_on_card':{
      'type':DataTypes.STRING,
      'allowNull':false
    },
    'card_number':{
      'type':DataTypes.STRING,
      'allowNull':false
    },
    'expiry_date':{
      'type':DataTypes.STRING,
      'allowNull':false
    },
    'billing_zip_code':{
      'type':DataTypes.STRING,
      'allowNull':false
    },
    'security_code':{
      'type':DataTypes.STRING,
      'allowNull':false
    },
    'card_type':{
      'type':DataTypes.ENUM('Visa', 'MasterCard', 'Rupay'),
      'allowNull':false
    }
  }, {
    'tableName':'credit_card_details', 
    'timestamps':true
  });

  return CreditCardDetails;
};

module.exports = {creditCardDetailsModel};