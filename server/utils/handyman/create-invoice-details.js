const moment = require('moment');

const calculateTotalAmount = (serviceDetails, invoiceItems) => {
  // Calculate duration cost
  const totalDurationPrice = serviceDetails.duration * serviceDetails.price_per_hour;

  // Calculate total line item cost (if any)
  const totalItemCost = invoiceItems?.reduce((sum, item) => sum + (item.quantity * item.unit_cost), 0) || 0;

  // Final total amount
  const totalAmount = totalDurationPrice + totalItemCost;

  return {totalAmount, totalDurationPrice, totalItemCost};
};

const storeserviceDetails = async (serviceDetails, booking_id, totalAmount, db, transaction) => {
  try {
    // Convert due date to UTC for comparison
    const dueDate = moment.utc(serviceDetails.due_date, 'YYYY-MM-DD').toDate();

    // Check if due date is in the past
    if (moment.utc().isAfter(dueDate)) throw {'message':'Due date cannot be in the past.', 'status':400};
    
    // Store invoice details with calculated total amount
    const serviceDetailsDetails = await db.invoiceDetails.create({
      booking_id,
      'payment_status':'Pending',
      'duration':serviceDetails.duration,
      'price_per_hour':serviceDetails.price_per_hour,
      'due_date':serviceDetails.due_date,
      'total_amount':totalAmount 
    }, {transaction});

    return serviceDetailsDetails;
  } catch (error) {
    throw error;
  }
};

const storeinvoiceItems = async (invoice_id, invoiceItems, db, transaction) => {
  try {
    if (invoiceItems && invoiceItems.length > 0) {
      const invoiceItemsDetails = invoiceItems.map(item => ({
        invoice_id,
        'item_name':item.item_name.trim(),
        'quantity':item.quantity,
        'unit_cost':item.unit_cost,
        'total_cost':item.quantity * item.unit_cost
      }));

      // Bulk insert line items
      await db.invoiceItem.bulkCreate(invoiceItemsDetails, {transaction});
    }
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error(error);
    throw error;
  }
};

module.exports = {storeinvoiceItems, storeserviceDetails, calculateTotalAmount};
