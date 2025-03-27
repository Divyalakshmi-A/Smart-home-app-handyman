const moment = require('moment');

/**
 * Calculates the total amount for an invoice, including duration and line items.
 * @param {Object} serviceDetails - The details of the service.
 * @param {Array} invoiceItems - The list of line items.
 * @returns {Object} - The calculated totals.
 */
const calculateTotalAmount = (serviceDetails, invoiceItems) => {
  try {
    // Convert price_per_hour and duration to a number before calculations
    const pricePerHour = parseFloat(serviceDetails.price_per_hour) || 0;
    const duration = parseFloat(serviceDetails.duration) || 0;

    // Calculate duration cost
    const totalDurationPrice = duration * pricePerHour;

    // Calculate total line item cost (if any)
    const totalItemCost = invoiceItems?.reduce((sum, item) => {
      const unitCost = parseFloat(item.unit_cost) || 0;
      return sum + (item.quantity * unitCost);
    }, 0) || 0;

    // Final total amount
    const totalAmount = totalDurationPrice + totalItemCost;

    return {totalAmount, totalDurationPrice, totalItemCost, pricePerHour, duration};
  } catch (error) {
    throw error;
  }
};

/**
 * Stores service details in the database.
 * @param {Object} serviceDetails - The details of the service.
 * @param {string} booking_id - The booking ID.
 * @param {number} totalAmount - The total calculated amount.
 * @param {number} pricePerHour - The hourly price.
 * @param {number} duration - The duration of the service.
 * @param {Object} db - The database instance.
 * @param {Object} transaction - The transaction instance.
 * @returns {Promise<Object>} - The stored service details.
 */
const storeserviceDetails = async (serviceDetails, booking_id, totalAmount, pricePerHour, duration, db, transaction) => {
  try {
    // Convert due date to UTC for comparison
    const dueDate = moment.utc(serviceDetails.due_date, 'YYYY-MM-DD').toDate();

    // Check if due date is in the past  
    if (moment.utc().isAfter(dueDate)) throw {'message':'Due date cannot be in the past.', 'status':400};
    
    // Convert values to fixed decimal format before storing
    const totalAmountFormatted = parseFloat(totalAmount).toFixed(2);

    // Store invoice details with calculated total amount
    const serviceDetailsInfo = await db.invoiceDetails.create({
      booking_id,
      'payment_status':'Pending',
      'duration':duration,
      'price_per_hour':pricePerHour,
      'due_date':serviceDetails.due_date,
      'total_amount':totalAmountFormatted
    }, {transaction});

    return serviceDetailsInfo;
  } catch (error) {
    throw error;
  }
};

/**
 * Stores invoice items in the database.
 * @param {string} invoice_id - The invoice ID.
 * @param {Array} invoiceItems - The list of items to be stored.
 * @param {Object} db - The database instance.
 * @param {Object} transaction - The transaction instance.
 * @returns {Promise<void>} - Resolves when items are stored.
 */
const storeinvoiceItems = async (invoice_id, invoiceItems, db, transaction) => {
  try {
    // Check if there are invoice items to store
    if (invoiceItems && invoiceItems.length > 0) {
      const invoiceItemsDetails = invoiceItems.map(item => {
        // Convert unitCost to a number before calculations
        const unitCost = parseFloat(item.unit_cost).toFixed(2);
        const totalCost = (item.quantity * parseFloat(item.unit_cost)).toFixed(2);

        return {
          invoice_id,
          'item_name':item.item_name.trim(),
          'quantity':item.quantity,
          'unit_cost':unitCost,
          'total_cost':totalCost
        };
      });

      // Bulk insert line items into the database
      await db.invoiceItem.bulkCreate(invoiceItemsDetails, {transaction});
    }
  } catch (error) {
    throw error;
  }
};

module.exports = {storeinvoiceItems, storeserviceDetails, calculateTotalAmount};