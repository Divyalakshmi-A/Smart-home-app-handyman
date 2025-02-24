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
    'booking_id':{
      'type':DataTypes.INTEGER,
      'allowNull':false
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
    'invoice_document':{
      'type':DataTypes.STRING,
      'allowNull':true
    },
    'payment_status':{
      'type':DataTypes.ENUM('Pending', 'Completed', 'Confirmed'),
      'allowNull':false,
      'default':'Pending'
    },
    'due_date':{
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