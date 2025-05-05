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
      'allowNull':false
    },
    'certification_number':{
      'type':DataTypes.STRING,
      'allowNull':false
    },
    'certificate_issued_date':{
      'type':DataTypes.DATEONLY,
      'allowNull':false
    },
    'certificate_expiry_date':{
      'type':DataTypes.DATEONLY,
      'allowNull':false
    },
    'certificate_file_path':{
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
  }, {
    'tableName':'handyman_certificate', 'timestamps':true});

  return HandymanCertificate;
};

module.exports = {handymanCertificateModel};