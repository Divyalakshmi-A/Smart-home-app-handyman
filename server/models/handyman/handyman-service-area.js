/**
 * Defines the HandymanServiceArea model using Sequelize.
 * @param {object} sequelize - The Sequelize instance.
 * @param {object} DataTypes - The Sequelize DataTypes.
 * @returns {object} - The defined Sequelize model for handyman service area.
 */
const handymanServiceAreaModel = (sequelize, DataTypes) => {
  const HandymanServiceArea = sequelize.define('HandymanServiceArea', {
    'service_area_id':{
      'type':DataTypes.INTEGER,
      'primaryKey':true,
      'allowNull':false,
      'autoIncrement':true
    },
    'handyman_id':{
      'type':DataTypes.INTEGER,
      'allowNull':false
    },
    'service_id':{
      'type':DataTypes.INTEGER,
      'allowNull':false
    },
    'state':{
      'type':DataTypes.STRING,
      'allowNull':false
    },
    'city':{
      'type':DataTypes.STRING,
      'allowNull':false
    },
    'is_active':{
      'type':DataTypes.BOOLEAN,
      'allowNull':false,
      'default':true
    }
  }, {
    'tableName':'handyman_service_area', 'timestamps':true});

  return HandymanServiceArea;
};

module.exports = {handymanServiceAreaModel};