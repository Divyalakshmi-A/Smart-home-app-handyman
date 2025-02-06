/**
 * Defines the AdminInfo model using Sequelize.
 * @param {object} sequelize - The Sequelize instance.
 * @param {object} DataTypes - The Sequelize DataTypes.
 * @returns {object} - The defined Sequelize model for admin information.
 */
const adminInfoModel = (sequelize, DataTypes) => {
  const AdminInfo = sequelize.define('AdminInfo', {
    'admin_id': {
      'type': DataTypes.INTEGER,
      'primaryKey': true,
      'allowNull': false,
      'autoIncrement': true
    },
    'email_id': {
      'type': DataTypes.STRING,
      'allowNull': false,
      'unique': true,
      'validate': {
        isEmail: true
      }
    },
    'password': {
      'type': DataTypes.STRING,
      'allowNull': false
    }
  }, {
    'tableName': 'admin_info',
    'timestamps': true
  });

  return AdminInfo;
};

module.exports = { adminInfoModel };