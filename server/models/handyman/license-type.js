/**
 * Defines the UserInfo model using Sequelize.
 * @param {object} sequelize - The Sequelize instance.
 * @param {object} DataTypes - The Sequelize DataTypes.
 * @returns {object} - The defined Sequelize model for license type details.
 */
const licenseTypeModel = (sequelize, DataTypes) => {
  const LicenseType = sequelize.define('LicenseType', {
    'license_type_id':{
      'type':DataTypes.INTEGER,
      'primaryKey':true,
      'allowNull':false,
      'autoIncrement':true
    },
    'license_type':{
      'type':DataTypes.STRING,
      'allowNull':false,
      'validate':{
        'len':[3, 255]
      }
    }
  }, {'tableName':'license_type', 'timestamps':true});

  return LicenseType;
};

module.exports = {licenseTypeModel};