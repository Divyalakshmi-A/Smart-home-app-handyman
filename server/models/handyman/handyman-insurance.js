/**
 * Defines the HandymanInsurance model using Sequelize.
 * @param {object} sequelize - The Sequelize instance.
 * @param {object} DataTypes - The Sequelize DataTypes.
 * @returns {object} - The defined Sequelize model for handyman insurance.
 */
const handymanInsuranceModel = (sequelize, DataTypes) => {
  const HandymanInsurance = sequelize.define('HandymanInsurance', {
    'insurance_id':{
      'type':DataTypes.INTEGER,
      'primaryKey':true,
      'allowNull':false,
      'autoIncrement':true
    },
    'handyman_id':{
      'type':DataTypes.INTEGER,
      'allowNull':false
    },
    'insurance_provider':{
      'type':DataTypes.STRING,
      'allowNull':true
    },
    'policy_number':{
      'type':DataTypes.STRING,
      'allowNull':true
    },
    'insurance_type_id':{
      'type':DataTypes.INTEGER,
      'allowNull':true
    },
    'liability_proof_path':{
      'type':DataTypes.STRING,
      'allowNull':true
    },
    'issued_date':{
      'type':DataTypes.DATEONLY,
      'allowNull':true
    },
    'expiry_date':{
      'type':DataTypes.DATEONLY,
      'allowNull':true
    },
    'is_verified':{
      'type':DataTypes.BOOLEAN,
      'allowNull':true
    },
    'comment':{
      'type':DataTypes.STRING,
      'allowNull':true
    }
  }, {
    'tableName':'handyman_insurance', 'timestamps':true});

  return HandymanInsurance;
};

module.exports = {handymanInsuranceModel};