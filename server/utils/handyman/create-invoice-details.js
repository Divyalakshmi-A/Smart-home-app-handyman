const moment = require('moment');

/**
 * Calculates the total amount for an invoice, including duration and line items.
 * @param {Object} invoiceDetails - The details of the service.
 * @param {Array} invoiceItems - The list of line items.
 * @returns {Object} - The calculated totals.
 */
const calculateTotalAmount = (invoiceDetails, invoiceItems) => {
  try {
    // Convert price_per_hour and duration to a number before calculations
    const pricePerHour = parseFloat(invoiceDetails.price_per_hour) || 0;
    const duration = parseFloat(invoiceDetails.duration) || 0;

    // Calculate duration cost
    const totalDurationPrice = duration * pricePerHour;

    /**
     * Calculate the total cost of all invoice items
     * `reduce` iterates over `invoiceItems` to sum up the cost of each item
     * Each item's total cost is calculated as `quantity * unit_cost`
     *`parseFloat(item.unit_cost) || 0` ensures `unit_cost` is a valid number
     * The initial value of `sum` is set to 0 to handle cases where `invoiceItems` is empty
     */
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
 * @param {Object} invoiceDetails - The details of the service.
 * @param {string} booking_id - The booking ID.
 * @param {number} totalAmount - The total calculated amount.
 * @param {number} pricePerHour - The hourly price.
 * @param {number} duration - The duration of the service.
 * @param {Object} db - The database instance.
 * @param {Object} transaction - The transaction instance.
 * @returns {Promise<Object>} - The stored service details.
 */
const storeInvoiceDetails = async (invoiceDetails, booking_id, totalAmount, pricePerHour, duration, db, transaction) => {
  try {
    /**
     * Determine due date:
     * - If `invoiceDetails.due_date` is provided, use it.
     * - Otherwise, default to today's date.
     */
    const dueDate = invoiceDetails.due_date 
      ? moment.utc(invoiceDetails.due_date, 'YYYY-MM-DD').toDate() 
      : moment.utc().toDate();

    // Check if due date is in the past  
    if (moment.utc().isAfter(dueDate)) throw {'message':'Due date cannot be in the past.', 'status':400};
    
    // Convert values to fixed decimal format before storing
    const totalAmountFormatted = parseFloat(totalAmount).toFixed(2);

    // Store invoice details with calculated total amount
    const invoiceDetailsInfo = await db.invoiceDetails.create({
      booking_id,
      'payment_status':'Pending',
      'duration':duration,
      'price_per_hour':pricePerHour,
      'due_date':dueDate,
      'total_amount':totalAmountFormatted
    }, {transaction});

    return invoiceDetailsInfo;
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
const storeInvoiceItems = async (invoice_id, invoiceItems, db, transaction) => {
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

      /**
       * Bulk create efficiently inserts multiple records at once
       * invoiceItemsDetails contains an array of objects, each representing an invoice item
       * Fields being inserted:
       * invoice_id : The ID of the associated invoice
       * description : Description of the item/service
       * quantity : Number of units for the item
       * unit_cost : Price per unit of the item
       * total_cost : Computed as `quantity * unit_cost
       * { transaction } ensures atomicity, meaning if any insert fails, all operations are rolled back
       */
      await db.invoiceItem.bulkCreate(invoiceItemsDetails, {transaction});

    }
  } catch (error) {
    throw error;
  }
};

module.exports = {storeInvoiceItems, storeInvoiceDetails, calculateTotalAmount};