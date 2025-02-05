/**
 * Defines the AdminBankDetails model using Sequelize.
 * @param {object} sequelize - The Sequelize instance.
 * @param {object} DataTypes - The Sequelize DataTypes.
 * @returns {object} - The defined Sequelize model for admin bank details.
 */
const adminBankDetailsModel = (sequelize, DataTypes) => {
  const AdminBankDetails = sequelize.define('AdminBankDetails', {
    'admin_bank_id': {
      'type': DataTypes.INTEGER,
      'primaryKey': true,
      'allowNull': false,
      'autoIncrement': true
    },
    'admin_id': {
      'type': DataTypes.INTEGER,
      'allowNull': false
    },
    'account_holder_name': {
      'type': DataTypes.STRING,
      'allowNull': false
    },
    'bank_name': {
      'type': DataTypes.STRING,
      'allowNull': false
    },
    'account_number': {
      'type': DataTypes.STRING,
      'allowNull': false
    },
    'routing_number': {
      'type': DataTypes.STRING,
      'allowNull': false
    },
    'account_type': {
      'type': DataTypes.ENUM('checking', 'savings', 'other'),
      'allowNull': false
    }
  }, {'tableName': 'admin_bank_details','timestamps': false,});

  return AdminBankDetails;
};

module.exports = { adminBankDetailsModel };