const dbmodel = require('../../models/db-connection');

/**
 * Update file path of the invoice details
 * @param {String} invoice_id - Invoice ID 
 * @param {String} filePath - File path of the invoice
 * @returns {Boolean} - Returns true if the invoice details are updated sucessfully
 */
const updateInvoiceDetails = async (invoice_id, filePath) => {
  try {
    // Initialize models
    const db = await dbmodel.initializeModels();

    // Update the file path in invoice details
    const invoice = await db.invoiceDetails.update({'invoice_document':filePath}, {'where':{'invoice_id':invoice_id}});

    // Throw error if invoice details are not updated
    if (!invoice) throw new Error('Failed to update invoice details');
    return true;
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error updating invoice details:', error);
    throw error;
  }
};

module.exports = {updateInvoiceDetails};