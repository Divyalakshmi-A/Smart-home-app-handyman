/**
 * Defines the HandymanCertificate model using Sequelize.
 * @param {object} sequelize - The Sequelize instance.
 * @param {object} DataTypes - The Sequelize DataTypes.
 * @returns {object} - The defined Sequelize model for handyman certificate.
 */
const handymanCertificateModel = (sequelize, DataTypes) => {
  const HandymanCertificate = sequelize.define('HandymanCertificate', {
    'certificate_id':{
      'type':DataTypes.INTEGER,
      'primaryKey':true,
      'allowNull':false,
      'autoIncrement':true
    },
    'handyman_id':{
      'type':DataTypes.INTEGER,
      'allowNull':false
    },
    'certification_type_id':{
      'type':DataTypes.INTEGER,
      'allowNull':true
    },
    'certification_number':{
      'type':DataTypes.STRING,
      'allowNull':true
    },
    'certificate_issued_date':{
      'type':DataTypes.DATEONLY,
      'allowNull':true
    },
    'certificate_expiry_date':{
      'type':DataTypes.DATEONLY,
      'allowNull':true
    },
    'is_california_specific':{
      'type':DataTypes.BOOLEAN,
      'allowNull':true
    },
    'certificate_file_path':{
      'type':DataTypes.STRING,
      'allowNull':true
    },
    'certificate_status':{
      'type':DataTypes.ENUM('Active', 'Expired', 'Revoked', 'Suspended'),
      'allowNull':true
    },
    'is_certified':{
      'type':DataTypes.BOOLEAN,
      'allowNull':true
    }
  }, {
    'tableName':'handyman_certificate', 'timestamps':true});

  return HandymanCertificate;
};

module.exports = {handymanCertificateModel};