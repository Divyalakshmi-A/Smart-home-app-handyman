/**
 * Defines the chat model using Sequelize.
 * @param {object} sequelize - The Sequelize instance.
 * @param {object} DataTypes - The Sequelize DataTypes.
 * @returns {object} - The defined Sequelize model for chat.
 */
const chatModel = (sequelize, DataTypes) => {
  const chat = sequelize.define('chat', {
    'chat_id':{
      'type':DataTypes.INTEGER,
      'primaryKey':true,
      'allowNull':false,
      'autoIncrement':true
    },
    'booking_id':{
      'type':DataTypes.INTEGER,
      'allowNull':false
    },
    'user_id':{
      'type':DataTypes.INTEGER,
      'allowNull':false
    },
    'handyman_id':{
      'type':DataTypes.INTEGER,
      'allowNull':false
    }
  }, {'tableName':'chat', 'timestamps':true}
  );

  return chat;
};

module.exports = {chatModel};