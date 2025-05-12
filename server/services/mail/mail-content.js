const Sib = require('sib-api-v3-sdk');
require('dotenv').config();

/**
 * create a mail content for sending otp
 * @param {String} otp
 * @param {String} email_id
 * @param {String} templateId
 * @returns {Object} response
 */

const createOTPMailContent = async(otp, email_id, templateId) => {
  try {

    // sendSmtpEmail used to set up the details of the mail
    const mailContent = new Sib.SendSmtpEmail();

    mailContent.sender = {'email':process.env.SENDER_EMAILID};
    mailContent.templateId = +templateId;
    mailContent.to = [{'email':email_id}];
    mailContent.params = {'otp':otp};
    return (mailContent);
  } catch (err) {
    throw err;
  }
};

/**
 * Create a email content for sending email notification
 * @param {object} - notificationDetails contains from,to,templateId,handyman_name, admin_name, type, replyTo.
 * @returns {Object} response
 */
const emailContent = async (notificationDetails) => {
  try {
    // SendSmtpEmail used to set up the details of the mail
    const mailContent = new Sib.SendSmtpEmail();

    // Set the sender email address dynamically
    mailContent.sender = {'email':notificationDetails.from};

    // Set the recipient email address as an array required format for multiple recipients
    mailContent.to = [{'email':notificationDetails.to}];

    // Set the template ID ensure it's cast to a number if stored as string in env
    mailContent.templateId = +notificationDetails.templateId;

    // Build params dynamically
    const params = {
      'handyman_name':notificationDetails.handyman_name,
      'retryCount':notificationDetails.retryCount
    };

    /**
     * Check if the notificationDetails contains the admin_name or type or rejection_comment_review_comment
     * append the details into params.
     */
    if (notificationDetails.admin_name) params.admin_name = notificationDetails.admin_name;

    if (notificationDetails.type) params.type = notificationDetails.type;

    if (notificationDetails.rejection_comment) params.rejection_comment = notificationDetails.rejection_comment;

    if (notificationDetails.review_comment) params.review_comment = notificationDetails.review_comment;

    mailContent.params = params;

    // Optional: Use replyTo for dynamic reply address
    if (notificationDetails.replyTo) mailContent.replyTo = {'email':notificationDetails.replyTo};
    
    return mailContent;
  } catch (err) {
    // eslint-disable-next-line no-console
    console.log('Error while creating email content', err);
    throw err;
  }
};

module.exports = {emailContent, createOTPMailContent};