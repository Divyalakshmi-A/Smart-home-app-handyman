/**
 * Defines the AdminSetting model using Sequelize for key-value settings.
 * @param {object} sequelize - The Sequelize instance.
 * @param {object} DataTypes - The Sequelize DataTypes.
 * @returns {object} - The defined Sequelize model for admin settings.
 */
const adminSettingModel = (sequelize, DataTypes) => {
  const AdminSetting = sequelize.define('AdminSetting', {
    'setting_id':{
      'type':DataTypes.INTEGER,
      'primaryKey':true,
      'allowNull':false,
      'autoIncrement':true
    },
    'key':{
      'type':DataTypes.STRING,
      'allowNull':false,
      'unique':true
    },
    'value':{
      'type':DataTypes.STRING,
      'allowNull':false
    }
  }, {
    'tableName':'admin_settings',
    'timestamps':true
  });

  return AdminSetting;
};

module.exports = {adminSettingModel};
