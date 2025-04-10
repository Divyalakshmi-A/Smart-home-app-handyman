const {Op} = require('sequelize');
const moment = require('moment');

const model = require('../../models/db-connection');

/**
 * Get all notifications for a specific handyman.
 * @param {number} handyman_id - The ID of the handyman whose notifications are to be fetched.
 * @returns {Array<object>} An array of notifications for the specified handyman.
 */
const getAllNotifications = async (handyman_id) => {
  try {
    const db = await model.initializeModels();

    // Calculate the date 30 days ago from today
    const today = moment();
    // Creates a new instance of 'today' to avoid modifying the original object
    const thirtyDaysAgo = today.clone().subtract(30, 'days').format('YYYY-MM-DD');

    /**
     * Op or is used to match records that satisfy at least one of multiple conditions.
     * Query to retrieve:
     * - All UNREAD notifications (no date filter).
     * - READ notifications updated within the last 30 days.
     * - Op.gte is used to filter records that have been updated within the last 30 days.
     * - Order the results by createdAt in descending order.
     */
    const notifications = await db.notification.findAll({
      'where':{
        'recipient_id':handyman_id,
        'recipient_type':'Handyman',
        [Op.or]:[
          {'read_status':'Unread'}, 
          {
            'read_status':'Read',
            'updatedAt':{[Op.gte]:thirtyDaysAgo} 
          }
        ]
      },
      'attributes':[
        'notification_id',
        'booking_id',
        'quote_id',
        'recipient_id',
        'recipient_type',
        'chat_id',
        'title',
        'message',
        'read_status',
        'createdAt',
        'updatedAt'
      ],
      'order':[['createdAt', 'DESC']]
    });

    const formattedNotifications = notifications.map(notification => ({
      'notification_id':notification.notification_id,
      'booking_id':notification.booking_id,
      'quote_id':notification.quote_id,
      'recipient_id':notification.recipient_id,
      'recipient_type':notification.recipient_type,
      'chat_id':notification.chat_id,
      'title':notification.title,
      'message':notification.message,
      'read_status':notification.read_status,
      'created_at':notification.createdAt,
      'updated_at':notification.updatedAt
    }));

    return formattedNotifications;
  } catch (error) {
    throw error;
  }
};

module.exports = {getAllNotifications};
