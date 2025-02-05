/**
 * Defines the HandymanBankDetails model using Sequelize.
 * @param {object} sequelize - The Sequelize instance.
 * @param {object} DataTypes - The Sequelize DataTypes.
 * @returns {object} - The defined Sequelize model for handyman bank details.
 */
const handymanBankDetailsModel = (sequelize, DataTypes) => {
  const HandymanBankDetails = sequelize.define('HandymanBankDetails', {
    'transaction_id':{
      'type':DataTypes.INTEGER,
      'primaryKey':true,
      'allowNull':false,
      'autoIncrement':true
    },
    'handyman_id':{
      'type':DataTypes.INTEGER,
      'allowNull':false
    },
    'account_holder_name':{
      'type':DataTypes.STRING,
      'allowNull':false
    },
    'bank_name':{
      'type':DataTypes.STRING,
      'allowNull':false
    },
    'routing_number':{
      'type':DataTypes.STRING,
      'allowNull':false
    },
    'account_number':{
      'type':DataTypes.STRING,
      'allowNull':false
    },
    'account_type':{
      'type':DataTypes.ENUM('checking', 'savings', 'other'),
      'allowNull':false
    }
  }, {
    'tableName':'handyman_bank_details', 'timestamps':true});

  return HandymanBankDetails;
};

module.exports = {handymanBankDetailsModel};