const model = require('../../models/db-connection');
const utils = require('../../utils/handyman/create-price-quote'); 

/**
 * Creates quote details for a handyman.
 *
 * @param {number} handymanId - The ID of the handyman.
 * @param {string} quote_id - The unique quote ID.
 * @param {Array} quoteItems - List of quote items to be included in the quote.
 * @param {Object} quoteDetails - Additional details related to the quote.
 * @returns {Promise<Object>} - A response object with a success message and status.
 * @throws {Object} - Throws an error if validation fails or a database operation encounters an issue.
 */
const createQuoteDetails = async (handymanId, quote_id, quoteItems, quoteDetails) => {
  // Initialize database models
  const db = await model.initializeModels();
  
  // Start a transaction
  const transaction = await db.sequelize.transaction();

  try {
    /**
     * Fetches the quote details for a specific handyman and quote combination.
     * 
     * Retrieves the handyman's response from the `handymanQuote` table.
     * Filters by `handyman_id` and `quote_id`.
     * Selects only necessary fields: `quote_id`, `status`, and `quote_response_id`.
     * Includes associated `handymanQuoteItem` entries (via relationship alias `handymanQuoteItem`) and fetches their `quote_response_id`.
     */
    const priceQuoteDetails = await db.handymanQuote.findOne({
      'where':{'handyman_id':handymanId, 'quote_id':quote_id},
      'attributes':['quote_id', 'status', 'quote_response_id'],
      'include':[
        {
          'model':db.handymanQuoteItem,
          'as':'handymanQuoteItem',
          'attributes':['quote_response_id']
        }
      ]
    });
    
    // Check if the quote exists for the given handyman_id
    if (!priceQuoteDetails) throw {'message':'The selected price quote does not belong to this handyman.', 'status':400};

    // Check if a quote already exists for the given handyman
    const existingHandymanQuote = await db.handymanQuote.findOne({
      'where':{'quote_id':quote_id, 'handyman_id':handymanId, 'status':'Quoted'}
    });
        
    // If an quote already exists for this quote_id, prevent duplicate creation
    if (existingHandymanQuote) throw {'message':'A price quote has already been submitted by this handyman.', 'status':409};

    // Calculate total amount, price per hour, and duration based on quote details and items
    const {totalAmount, pricePerHour, duration} = utils.calculateTotalAmount(quoteDetails, quoteItems);

    // Store quote details in the database and retrieve the newly created quote response ID
    await utils.updateQuoteDetails(quoteDetails, quote_id, handymanId, totalAmount, pricePerHour, duration, db, transaction);

    // Extract quote_response_id from quoteDetailsInfo
    const quote_response_id = priceQuoteDetails.quote_response_id;

    // If there are quote items, store them in the database under the same quote response ID
    if (quoteItems && quoteItems.length > 0) await utils.storeQuoteItems(quote_response_id, quoteItems, db, transaction);

    pushNotification.pushNotificationEmitter.emit('push', {
      'handyman_id':requestedService?.handyman_id,
      'title':'New Booking',
      'body':notificationMessage,
      // eslint-disable-next-line no-inline-comments, line-comment-position
      'retryCount':0 // Initialize retry count as 0
    });
    
    // Commit the transaction after successful execution
    await transaction.commit();

    return {'message':'Price quote details updated successfully', 'status':200};
  } catch (error) {
    // Rollback transaction if any error occurs
    await transaction.rollback();
    // eslint-disable-next-line no-console
    console.error('Error while creating price quote details:', error);
    throw error; 
  }
};

module.exports = {createQuoteDetails};