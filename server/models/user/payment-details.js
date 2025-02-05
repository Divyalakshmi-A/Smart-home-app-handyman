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
    'user_id':{
      'type':DataTypes.INTEGER,
      'allowNull':false
    },
    'amount':{
      'type':DataTypes.DECIMAL,
      'allowNull':false
    },
    'payment_method':{
      'type':DataTypes.ENUM('credit_card', 'debit_card', 'paypal', 'bank_transfer', 'cash'),
      'allowNull':false
    },
    'payment_status':{
      'type':DataTypes.ENUM('Pending', 'Completed', 'Failed', 'Refunded'),
      'allowNull':false
    },
    'transaction_date':{
      'type':DataTypes.DATEONLY,
      'allowNull':false
    }
  }, {
    'tableName':'payment_details',
    'timestamps':true
  });

  return PaymentDetails;
};

module.exports = {paymentDetailsModel};