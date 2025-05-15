/**
 * Defines the ServiceCategory model using Sequelize.
 * @param {object} sequelize - The Sequelize instance.
 * @param {object} DataTypes - The Sequelize DataTypes.
 * @returns {object} - The defined Sequelize model for service category.
 */
const serviceCategoryModel = (sequelize, DataTypes) => {
  const ServiceCategory = sequelize.define('ServiceCategory', {
    'category_id':{
      'type':DataTypes.INTEGER,
      'primaryKey':true,
      'allowNull':false,
      'autoIncrement':true
    },
    'category':{
      'type':DataTypes.STRING,
      'allowNull':false
    },
    'file_path':{
      'type':DataTypes.STRING, 
      'allowNull':true
    },
    'status':{
      'type':DataTypes.ENUM('Active', 'Inactive'),
      'defaultValue':'Inactive',
      'allowNull':false
    }
  }, {
    'tableName':'service_category', 'timestamps':true
  });

  return ServiceCategory;
};

module.exports = {serviceCategoryModel};