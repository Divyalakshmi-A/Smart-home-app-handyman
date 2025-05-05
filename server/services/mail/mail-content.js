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

module.exports = {
  createOTPMailContent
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

    mailContent.sender = {'email':notificationDetails.from};
    mailContent.to = [{'email':notificationDetails.to}];
    mailContent.templateId = +notificationDetails.templateId;

    // Build params dynamically
    const params = {
      'handyman_name':notificationDetails.handyman_name,
      'retryCount':notificationDetails.retryCount
    };

    if (notificationDetails.admin_name) params.admin_name = notificationDetails.admin_name;

    if (notificationDetails.document_type) params.document_type = notificationDetails.document_type;

    if (notificationDetails.rejection_comment) params.rejection_comment = notificationDetails.rejection_comment;

    if (notificationDetails.review_comment) params.review_comment = notificationDetails.review_comment;

    mailContent.params = params;

    // Optional: Use replyTo if you want dynamic reply address
    if (notificationDetails.replyTo) mailContent.replyTo = {'email':notificationDetails.replyTo};
    
    return mailContent;
  } catch (err) {
    throw err;
  }
};

module.exports = {emailContent};