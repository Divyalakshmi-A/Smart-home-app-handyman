const moment = require('moment');

/**
 * Calculates the total amount for an quote, including duration and quote items.
 * @param {Object} quoteDetails - The details of the quote.
 * @param {Array} quoteItems - The list of quote items.
 * @returns {Object} - The calculated totals.
 */
const calculateTotalAmount = (quoteDetails, quoteItems) => {
  try {
    // Convert price_per_hour and duration to a number before calculations
    const pricePerHour = parseFloat(quoteDetails.price_per_hour) || 0;
    const duration = parseFloat(quoteDetails.duration) || 0;

    // Calculate duration cost
    const totalDurationPrice = duration * pricePerHour;

    /**
     * Calculate the total cost of all quote items
     * `reduce` iterates over `quoteItems` to sum up the cost of each item
     * Each item's total cost is calculated as `quantity * unit_cost`
     *`parseFloat(item.unit_cost) || 0` ensures `unit_cost` is a valid number
     * The initial value of `sum` is set to 0 to handle cases where `quoteItems` is empty
     */
    const totalItemCost = quoteItems?.reduce((sum, item) => {
      // Assign quantity from the request, default to 1 if quantity is undefined or null
      const quantity = item.quantity ?? 1;
      const unitCost = parseFloat(item.unit_cost) || 0;
      return sum + (quantity * unitCost);
    }, 0) || 0;

    // Final total amount
    const totalAmount = totalDurationPrice + totalItemCost;

    return {totalAmount, pricePerHour, duration};
  } catch (error) {
    throw error;
  }
};

/**
 * Update quote details for a given handyman, update the quote status, and handle price quote status update
 * if all handyman have quoted.
 * 
 * @param {Object} quoteDetails - The quote details containing information like valid_until and description.
 * @param {number} quote_id - The unique identifier of the quote.
 * @param {number} handymanId - The unique identifier of the handyman.
 * @param {number} totalAmount - The total cost of the quote.
 * @param {number} pricePerHour - The hourly price for the handyman.
 * @param {number} duration - The estimated duration for the job.
 * @param {Object} db - The database instance to interact with the Sequelize ORM.
 * @param {Object} transaction - The transaction object to ensure atomicity in database operations.
 * @returns {Object} - Returns the updated quote details info.
 * @throws {Object} - Throws an error if the due date is in the past or any other error occurs.
 */
const updateQuoteDetails = async (quoteDetails, quote_id, handymanId, totalAmount, pricePerHour, duration, db, transaction) => {
  try {
    const today = moment.utc();

    // Convert the 'valid_until' date from the quote details into a UTC moment object for comparison  
    const dueDate = moment.utc(quoteDetails.valid_until, 'YYYY-MM-DD');

    // Check if the due date is in the past
    if (moment.utc().isAfter(dueDate)) throw {'message':'Due date cannot be in the past.', 'status':400};
    
    // Check if the due date exceeds 30 days from today
    const thirtyDaysFromNow = today.clone().add(30, 'days');
    
    // Ensure the due date is within 30 days from today to prevent overly long validity periods
    if (dueDate.isAfter(thirtyDaysFromNow)) throw {'message':'Due date cannot be more than 30 days in the future.', 'status':400};
    
    // Convert the total amount to a fixed decimal format (2 decimal places)
    const totalAmountFormatted = parseFloat(totalAmount).toFixed(2);

    // Update the quote details for the specific handyman, statusand quote ID in the handyman_quote table
    const quoteDetailsInfo = await db.handymanQuote.update(
      {
        'status':'Quoted',              
        'duration':duration,            
        'price_per_hour':pricePerHour, 
        'valid_until':dueDate,          
        'total_cost':totalAmountFormatted,  
        'description':quoteDetails.description ? quoteDetails.description : null  
      },
      { 
        'where':{'quote_id':quote_id, 'handyman_id':handymanId, 'status':'Pending'},
        transaction 
      }
    );

    // Throw an error if no rows are updated because the quote status is not 'Pending'.
    if (quoteDetailsInfo[0] === 0) throw {'message':'Quote details could not be updated because the status is not Pending.', 'status':400};

    /**
     * Fetches handyman quote details for a specific quote ID, ordered by the most recent quote response.
     * Checks if the last response's status is 'Quoted'.
     * If the status is 'Quoted', updates the `priceQuote` table's status to 'Quoted'.
     * Ensures only the most recent quote response affects the `priceQuote` status.
     * Returns the updated quote details after the operation.
     * The logic ensures the `priceQuote` status reflects the final handyman's quote status.
     */
    const [handymanQuoteResponse] = await db.sequelize.query(`
      SELECT 
        handyman_id,
        status,
        quote_response_id
      FROM handyman_quote
      WHERE quote_id = :quoteId
      ORDER BY quote_response_id DESC 
    `, {
      'replacements':{'quoteId':quote_id},
      transaction
    });
    
    // Check the length of handymanQuoteResponse to ensure that we have at least one entry
    if (handymanQuoteResponse.length > 0) {
      const lastHandyman = handymanQuoteResponse[0];       
      // Check the status of the last entry (recent quote response)
      if (lastHandyman.status === 'Quoted') {
        await db.priceQuote.update(
          {'status':'Quoted'},
          {'where':{'quote_id':quote_id}, transaction}
        );
      }
    }
    
    // Return the quote details information after the update
    return quoteDetailsInfo;
  } catch (error) {
    throw error;
  }
};

/**
 * Stores quote items in the database.
 * @param {string} quote_response_id - The quote response ID.
 * @param {Array} quoteItems - The list of items to be stored.
 * @param {Object} db - The database instance.
 * @param {Object} transaction - The transaction instance.
 * @returns {Promise<void>} - Resolves when items are stored.
 */
const storeQuoteItems = async (quote_response_id, quoteItems, db, transaction) => {
  try {
    // Check if there are quote items to store
    if (quoteItems && quoteItems.length > 0) {
      const quoteItemsDetails = quoteItems.map(item => {
        // Convert unitCost to a number before calculations
        const quantity = item.quantity ?? 1;
        const unitCost = parseFloat(item.unit_cost).toFixed(2);
        const totalCost = (quantity * parseFloat(item.unit_cost)).toFixed(2);

        return {
          quote_response_id,
          'item_name':item.item_name.trim(),
          'quantity':quantity,
          'unit_cost':unitCost,
          'total_cost':totalCost
        };
      });
      
      /**
       * Bulk create efficiently inserts multiple records at once
       * quoteItemsDetails contains an array of objects, each representing an quote item
       * Fields being inserted:
       * quote_id,description,quantity,unit_cost,total_cost.
       * transaction ensures atomicity, meaning if any insert fails, all operations are rolled back
       */
      await db.handymanQuoteItem.bulkCreate(quoteItemsDetails, {transaction});
    }
  } catch (error) {
    throw error;
  }
};

module.exports={calculateTotalAmount, updateQuoteDetails, storeQuoteItems};