/**
 * Defines the invoice cost breakdown model using Sequelize.
 * @param {object} sequelize - The Sequelize instance.
 * @param {object} DataTypes - The Sequelize DataTypes.
 * @returns {object} - The defined Sequelize model for invoice cost breakdown details.
 */
const invoiceCostBreakdownModel = (sequelize, DataTypes) => {
  const invoiceCostBreakdown = sequelize.define('costBreakdown',
    {
      'cost_breakdown_id':{
        'type':DataTypes.INTEGER,
        'primaryKey':true,
        'autoIncrement':true
      },
      'invoice_id':{
        'type':DataTypes.INTEGER,
        'allowNull':true
      },
      'description':{
        'type':DataTypes.STRING,
        'allowNull':true
      },
      'amount':{
        'type':DataTypes.DECIMAL,
        'allowNull':false
      }
    }, {'tableName':'invoice_cost_break_down', 'timestamps':true});

  return invoiceCostBreakdown;
};

module.exports = {invoiceCostBreakdownModel};