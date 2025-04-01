/**
 * Defines the AdminLoginInfo model using Sequelize.
 * @param {object} sequelize - The Sequelize instance.
 * @param {object} DataTypes - The Sequelize DataTypes.
 * @returns {object} - The defined Sequelize model for admin information.
 */
const adminLoginInfoModel = (sequelize, DataTypes) => {
  const AdminInfo = sequelize.define('AdminLoginInfo', {
    'admin_id':{
      'type':DataTypes.INTEGER,
      'primaryKey':true,
      'allowNull':false,
      'autoIncrement':true
    },
    'email_id':{
      'type':DataTypes.STRING,
      'allowNull':false,
      'unique':true,
      'validate':{
        'isEmail':true
      }
    },
    'password':{
      'type':DataTypes.STRING,
      'allowNull':false
    }
  }, {
    'tableName':'admin_login_info',
    'timestamps':true
  });

  return AdminInfo;
};

module.exports = {adminLoginInfoModel};