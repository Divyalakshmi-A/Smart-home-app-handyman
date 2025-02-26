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
    'state':{
      'type':DataTypes.STRING,
      'allowNull':false
    },
    'city':{
      'type':DataTypes.STRING,
      'allowNull':false
    },
    'postal_code':{
      'type':DataTypes.STRING,
      'allowNull':true,
      'validate':{
        'is':/^[0-9]{5,6}$/
      }
    }
  }, {
    'tableName':'handyman_service_area', 'timestamps':true});

  return HandymanServiceArea;
};

module.exports = {handymanServiceAreaModel};