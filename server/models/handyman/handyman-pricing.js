/**
 * Defines the HandymanPricing model using Sequelize.
 * @param {object} sequelize - The Sequelize instance.
 * @param {object} DataTypes - The Sequelize DataTypes.
 * @returns {object} - The defined Sequelize model for handyman pricing.
 */
const handymanPricingModel = (sequelize, DataTypes) => {
  const HandymanPricing = sequelize.define('HandymanPricing', {
    'price_id':{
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
    'base_charges':{
      'type':DataTypes.DECIMAL,
      'allowNull':false
    },
    'base_charge_type':{
      'type':DataTypes.ENUM('Hourly', 'Fixed', 'PerService'),
      'allowNull':false
    }
  }, {
    'tableName':'handyman_pricing', 'timestamps':true});

  return HandymanPricing;
};

module.exports = {handymanPricingModel};