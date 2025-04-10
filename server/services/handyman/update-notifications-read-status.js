const model = require('../../models/db-connection');

/**
 * @description Updates the read status of a notification for a handyman.
 * @param {number} notification_id The ID of the notification to be updated.
 * @param {number} handyman_id The ID of the handyman updating the notification status.
 * @returns {object} A message indicating the success of the operation.
 * @throws {object} An error object containing status and message if the operation fails.
 */
const updateNotificationsReadStatus = async (notification_id, handyman_id) => {
  try {
    // Initialize database models
    const db = await model.initializeModels();
  
    // Check if the notifications exist for the handyman
    const notification = await db.notification.findOne({
      'where':{
        notification_id,
        'recipient_id':handyman_id,
        'recipient_type':'Handyman'
      }
    });
  
    if (!notification) throw {'status':400, 'message':'Notification not found or unauthorized access'};
  
    // Check if the notification is already marked as Read
    if (notification.read_status === 'Read') throw {'status':400, 'message':'This notification has already been marked as read'};
    
    // Update the notification status to Read
    await notification.update({'read_status':'Read'});
  
    return {'message':'Notification marked as Read successfully'};
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error updating notification read status:', error);
    throw error;
  }
};
  
module.exports = {updateNotificationsReadStatus};