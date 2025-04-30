/**
 * Defines the Review Comments model using Sequelize.
 * @param {object} sequelize - The Sequelize instance.
 * @param {object} DataTypes - The Sequelize DataTypes.
 * @returns {object} - The defined Sequelize model for review Comments.
 */
const reviewCommentModel = (sequelize, DataTypes) => {
  const ReviewComment = sequelize.define('ReviewComment', {
    'review_id':{
      'type':DataTypes.INTEGER,
      'primaryKey':true,
      'allowNull':false,
      'autoIncrement':true
    },
    'handyman_id':{
      'type':DataTypes.INTEGER,
      'allowNull':false
    },
    'comment':{
      'type':DataTypes.TEXT,
      'allowNull':false
    },
    'type':{
      'type':DataTypes.ENUM('Profile', 'License', 'Certificate'),
      'allowNull':false
    },
    'resubmitted_at':{
      'type':DataTypes.DATE,
      'allowNull':true
    }
  }, {
    'tableName':'review_comments',
    'timestamps':true
  });

  return ReviewComment;
};

module.exports = {reviewCommentModel};