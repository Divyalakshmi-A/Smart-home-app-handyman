const model = require('../../models/db-connection');
const decrypt = require('../../utils/handyman/decrypt-message');

/**
 * Get chat messages for a specific booking and handyman.
 * @param {number} booking_id - Booking ID
 * @param {number} chat_id - Chat ID
 * @param {number} handyman_id - Handyman ID
 * @returns {Array<object>} - List of chat messages with decrypted content and sender info
 */
const getSpecificChat = async (booking_id, chat_id, handyman_id) => {
  try {
    // Initialize the db models.
    const db = await model.initializeModels();

    /**
     * Query to fetch if the handyman have bookings.
     * The 'include' attribute is used to include related models in the query result.
     * In this case:
     * - It includes the 'handymanServices' model, which is related to the 'booking' model.
     * - The 'as' keyword defines an alias ('handymanServices') to reference the related model in the returned result.
     * - The 'where' clause applies a filter to the included 'handymanServices' model, ensuring that only records matching the given 'handyman_id' are included.
     * - The 'required: true' setting enforces an INNER JOIN between the 'booking' and 'handymanServices' models, meaning that only bookings with an associated handyman service will be returned.
     */
    const booking = await db.booking.findOne({
      'where':{booking_id},
      'attributes':['user_id', 'service_id'],
      'include':[
        {
          'model':db.handymanServices,
          'as':'handymanServices',
          'where':{handyman_id},
          'required':true
        }
      ]
    });
    
    // If booking not found for the handyman throws an error.
    if (!booking) throw {'status':400, 'message':'Handyman has no access to this booking.'};

    const userId = booking.user_id;
    
    // Fetch chat using chat_id and booking_id
    const chat = await db.chat.findOne({
      'attribute':['user_id'],
      'where':{chat_id, booking_id}
    });

    // If chat not found for the booking throws an error
    if (!chat) throw {'status':400, 'message':'Chat not found for this booking.'};

    // If the user_id in chat and booking are not equal throws an error
    if (chat.user_id !== booking.user_id) throw {'status':400, 'message':'User mismatch between booking and chat.'};
    
    // Fetch the specific messages using chat_id and ordered the message based on createdAt.
    const messages = await db.message.findAll({
      'where':{chat_id},
      'attributes':['message_id', 'sender_id', 'sender_type', 'message', 'read_status', 'createdAt', 'updatedAt'],
      'order':[['createdAt', 'ASC']]
    });

    // Fetch the user details based on the sender_id.
    const userInfo = await db.user.findOne({
      'where':{'user_id':messages[0]?.sender_id},
      'attributes':['first_name', 'last_name']
    });

    // Initialize the empty array.
    const formattedMessages = [];

    // Loop through each message to validate sender and decrypt content
    for (const msg of messages) {
      /**
       * Validate message sender:
       * - If sender_type is 'user', the sender_id must match the userId from the booking
       * - If sender_type is 'handyman', the sender_id must match the provided handyman_id
       * - If not, throw an unauthorized access error
       */
      if (msg.sender_type === 'user' && msg.sender_id !== userId || msg.sender_type === 'handyman' && msg.sender_id !== handyman_id) throw {'status':400, 'message':'Message sent by unauthorized user.'};
      
      let decrypted;

      // Decrypt the message content.
      decrypted = await decrypt.decryptMessage(msg.message);
             
      //  Push the decrypted and formatted message into the array
      formattedMessages.push({
        'message_id':msg.message_id,
        'sender_type':msg.sender_type,
        'message':decrypted,
        'read_status':msg.read_status,
        'created_at':msg.createdAt,
        'updated_at':msg.updatedAt
      });
    }
  
    // Return formatted result
    return {
      'first_name':userInfo?.first_name || '',
      'last_name':userInfo?.last_name || '',
      'messages':formattedMessages
    };
  
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error fetching chat messages:', error);
    throw error;
  }
};

module.exports = {getSpecificChat};