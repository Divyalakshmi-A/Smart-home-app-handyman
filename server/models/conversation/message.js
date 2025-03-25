/**
 * Defines the message model using Sequelize.
 * @param {object} sequelize - The Sequelize instance.
 * @param {object} DataTypes - The Sequelize DataTypes.
 * @returns {object} - The defined Sequelize model for message.
 */
const messageModel = (sequelize, DataTypes) => {
  const message = sequelize.define('message', {
    'message_id':{
      'type':DataTypes.INTEGER,
      'primaryKey':true,
      'allowNull':false,
      'autoIncrement':true
    },
    'chat_id':{
      'type':DataTypes.INTEGER,
      'allowNull':false
    },
    'sender_id':{
      'type':DataTypes.INTEGER,
      'allowNull':false
    },
    'sender_type':{
      'type':DataTypes.ENUM('user', 'handyman'),
      'allowNull':false
    },
    'message':{
      'type':DataTypes.STRING,
      'allowNull':true
    },
    'media_path':{
      'type':DataTypes.STRING, 
      'allowNull':true
    },
    'read_status':{
      'type':DataTypes.ENUM('Read', 'Unread'),
      'allowNull':true
    }
  }, {'tableName':'message', 'timestamps':true}
  );

  return message;
};

module.exports = {messageModel};