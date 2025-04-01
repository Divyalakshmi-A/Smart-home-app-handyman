/**
 * Defines the HandymanServices model using Sequelize.
 * @param {object} sequelize - The Sequelize instance.
 * @param {object} DataTypes - The Sequelize DataTypes.
 * @returns {object} - The defined Sequelize model for handyman services.
 */
const handymanServicesModel = (sequelize, DataTypes) => {
  const HandymanServices = sequelize.define('HandymanServices', {
    'service_id':{
      'type':DataTypes.INTEGER,
      'primaryKey':true,
      'allowNull':false,
      'autoIncrement':true
    },
    'handyman_id':{
      'type':DataTypes.INTEGER,
      'allowNull':false
    },
    'category_id':{
      'type':DataTypes.INTEGER,
      'allowNull':false
    },
    'is_active':{
      'type':DataTypes.BOOLEAN,
      'allowNull':false,
      'default':true
    }
  }, {
    'tableName':'handyman_services', 'timestamps':true
  });

  return HandymanServices;
};

module.exports = {handymanServicesModel};