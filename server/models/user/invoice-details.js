/**
 * Defines the InvoiceDetails model using Sequelize.
 * @param {object} sequelize - The Sequelize instance.
 * @param {object} DataTypes - The Sequelize DataTypes.
 * @returns {object} - The defined Sequelize model for invoice details.
 */
const invoiceDetailsModel = (sequelize, DataTypes) => {
  const InvoiceDetails = sequelize.define('InvoiceDetails', {
    'invoice_id':{
      'type':DataTypes.INTEGER,
      'primaryKey':true,
      'allowNull':false,
      'autoIncrement':true
    },
    'user_id':{
      'type':DataTypes.INTEGER,
      'allowNull':false
    },
    'handyman_id':{
      'type':DataTypes.INTEGER,
      'allowNull':false
    },
    'service_id':{
      'type':DataTypes.INTEGER,
      'allowNull':true
    },
    'invoice_number':{
      'type':DataTypes.STRING,
      'allowNull':false
    },
    'amount':{
      'type':DataTypes.DECIMAL,
      'allowNull':false
    },
    'tax':{
      'type':DataTypes.DECIMAL,
      'allowNull':false
    },
    'total_amount':{
      'type':DataTypes.DECIMAL,
      'allowNull':false
    },
    'invoice_date':{
      'type':DataTypes.DATEONLY,
      'allowNull':false
    }
  }, {
    'tableName':'invoice_details',
    'timestamps':true
  });

  return InvoiceDetails;
};

module.exports = {invoiceDetailsModel};