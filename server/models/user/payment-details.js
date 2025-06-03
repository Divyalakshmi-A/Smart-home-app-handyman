/**
 * Defines the PaymentDetails model using Sequelize.
 * @param {object} sequelize - The Sequelize instance.
 * @param {object} DataTypes - The Sequelize DataTypes.
 * @returns {object} - The defined Sequelize model for payment details.
 */
const paymentDetailsModel = (sequelize, DataTypes) => {
  const PaymentDetails = sequelize.define('PaymentDetails', {
    'payment_id':{
      'type':DataTypes.INTEGER,
      'primaryKey':true,
      'allowNull':false,
      'autoIncrement':true
    },
    'invoice_id':{
      'type':DataTypes.INTEGER,
      'allowNull':false
    },
    'payment_intent_id':{
      'type':DataTypes.STRING,
      'allowNull':true
    },
    'payment_method':{
      'type':DataTypes.ENUM('IN_HAND', 'IN_APP'),
      'allowNull':false
    }
  }, {
    'tableName':'payment_details',
    'timestamps':true
  });

  return PaymentDetails;
};

module.exports = {paymentDetailsModel};