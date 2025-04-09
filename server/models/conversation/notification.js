/**
 * Defines the Notification model using Sequelize.
 * @param {object} sequelize - The Sequelize instance.
 * @param {object} DataTypes - The Sequelize DataTypes.
 * @returns {object} - The defined Sequelize model for message media.
 */
const notificationModel = (sequelize, DataTypes) => {
  const Notification = sequelize.define('Notification', {
    'notification_id':{
      'type':DataTypes.INTEGER,
      'primaryKey':true,
      'allowNull':false,
      'autoIncrement':true
    },
    'booking_id':{
      'type':DataTypes.INTEGER,
      'allowNull':true
    },
    'quote_id':{
      'type':DataTypes.INTEGER,
      'allowNull':true
    },
    'chat_id':{
      'type':DataTypes.INTEGER,
      'allowNull':true
    },
    'recipient_id':{
      'type':DataTypes.INTEGER,
      'allowNull':false
    },
    'recipient_type':{
      'type':DataTypes.ENUM('User', 'Handyman'),
      'allowNull':false,
      'default':'Handyman'
    },
    'title':{
      'type':DataTypes.STRING, 
      'allowNull':false
    },
    'message':{
      'type':DataTypes.STRING, 
      'allowNull':false
    },
    'read_status':{
      'type':DataTypes.ENUM('Read', 'Unread'),
      'allowNull':false,
      'default':'Unread'
    }
  }, {
    'tableName':'notification',
    'timestamps':true,
    'validate':{
      ensureOneRelationExists() {
        if (!this.booking_id && !this.quote_id && !this.chat_id) {
          throw new Error('Either booking_id or quote_id or chat_id must be provided.');
        }
      }
    }
  });

  return Notification;
};

module.exports = {notificationModel};