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
      'allowNull':false
    },
    'license_type_id':{
      'type':DataTypes.INTEGER,
      'allowNull':false
    },
    'license_issued_date':{
      'type':DataTypes.DATEONLY,
      'allowNull':false
    },
    'license_expiry_date':{
      'type':DataTypes.DATEONLY,
      'allowNull':false
    },
    'license_file_path':{
      'type':DataTypes.STRING,
      'allowNull':false
    },
    'reviewed_status':{
      'type':DataTypes.ENUM('Pending', 'Approved', 'Rejected', 'Reviewed'),
      'allowNull':false
    },
    'rejection_comment':{
      'type':DataTypes.STRING,
      'allowNull':true
    }
  }, {'tableName':'handyman_license', 'timestamps':true});

  return HandymanLicense;
};

module.exports = {handymanLicenseModel};