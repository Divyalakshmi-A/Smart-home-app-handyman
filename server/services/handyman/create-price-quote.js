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
     * Fetches quote details for a specific handyman based on `handyman_id` and `quote_id`.
     * - From `handymanQuote` table - Retrieves the fields: `quote_id`, `status`, and `quote_response_id`.
     * Includes associated `handymanQuoteItem` records - Aliased as `handymanQuoteItem`.
     * Only retrieves the `quote_response_id` field from the related table.
     * This is used to verify and respond to a specific quote linked to a handyman.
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
    if (!priceQuoteDetails) throw {'message':`Quote ID ${quote_id} does not belong to Handyman ID ${handymanId}`, 'status':400};

    // Check if a quote already exists for the given handyman
    const existingHandymanQuote = await db.handymanQuote.findOne({
      'where':{'quote_id':quote_id, 'handyman_id':handymanId, 'status':'Quoted'}
    });
        
    // If an quote already exists for this quote_id, prevent duplicate creation
    if (existingHandymanQuote) throw {'message':'This handyman has already provided a quote for this quote ID.', 'status':409};

    // Calculate total amount, price per hour, and duration based on quote details and items
    const {totalAmount, pricePerHour, duration} = utils.calculateTotalAmount(quoteDetails, quoteItems);

    // Store quote details in the database and retrieve the newly created quote response ID
    await utils.storeQuoteDetails(quoteDetails, quote_id, handymanId, totalAmount, pricePerHour, duration, db, transaction);

    // Extract quote_response_id from quoteDetailsInfo
    const quote_response_id = priceQuoteDetails.quote_response_id;

    // If there are quote items, store them in the database under the same quote response ID
    if (quoteItems && quoteItems.length > 0) await utils.storeQuoteItems(quote_response_id, quoteItems, db, transaction);

    // Commit the transaction after successful execution
    await transaction.commit();

    return {'message':'Quote details added successfully', 'status':200};
  } catch (error) {
    // Rollback transaction if any error occurs
    await transaction.rollback();
    // eslint-disable-next-line no-console
    console.error('Error while creating quote details:', error);
    throw error; 
  }
};

module.exports = {createQuoteDetails};