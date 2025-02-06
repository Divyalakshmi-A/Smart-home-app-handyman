/**
 * Defines the InsuranceType model using Sequelize.
 * @param {object} sequelize - The Sequelize instance.
 * @param {object} DataTypes - The Sequelize DataTypes.
 * @returns {object} - The defined Sequelize model for insurance type.
 */
const insuranceTypeModel = (sequelize, DataTypes) => {
  const InsuranceType = sequelize.define('InsuranceType', {
    'insurance_type_id':{
      'type':DataTypes.INTEGER,
      'primaryKey':true,
      'allowNull':false,
      'autoIncrement':true
    },
    'insurance_type':{
      'type':DataTypes.STRING,
      'allowNull':false
    }
  }, {'tableName':'insurance_type', 'timestamps':true});

  return InsuranceType;
};

module.exports = {insuranceTypeModel};