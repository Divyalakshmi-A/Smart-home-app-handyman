/**
 * Defines the HandymanLicense model using Sequelize.
 * @param {object} sequelize - The Sequelize instance.
 * @param {object} DataTypes - The Sequelize DataTypes.
 * @returns {object} - The defined Sequelize model for handyman license.
 */
const handymanLicenseModel = (sequelize, DataTypes) => {
  const HandymanLicense = sequelize.define('HandymanLicense', {
    'license_id':{
      'type':DataTypes.INTEGER,
      'primaryKey':true,
      'allowNull':false,
      'autoIncrement':true
    },
    'handyman_id':{
      'type':DataTypes.INTEGER,
      'allowNull':false
    },
    'license_number':{
      'type':DataTypes.STRING,
      'allowNull':true
    },
    'license_type_id':{
      'type':DataTypes.INTEGER,
      'allowNull':true
    },
    'license_issued_date':{
      'type':DataTypes.DATEONLY,
      'allowNull':true
    },
    'license_expiry_date':{
      'type':DataTypes.DATEONLY,
      'allowNull':true
    },
    'license_file_path':{
      'type':DataTypes.STRING,
      'allowNull':true
    },
    'is_verified':{
      'type':DataTypes.BOOLEAN,
      'allowNull':true
    }
  }, {'tableName':'handyman_license', 'timestamps':true});

  return HandymanLicense;
};

module.exports = {handymanLicenseModel};