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
 * @param {String} - from sender email_id
 * @param {String} - to receiver email_id
 * @param {String} - templateId for email templates
 * @param {object} - notificationDetails contains handyman_name, admin_name, type.
 * @returns {Object} response
 */
const emailContent = async(from, to, templateId, notificationDetails) => {
  try {

    // sendSmtpEmail used to set up the details of the mail
    const mailContent = new Sib.SendSmtpEmail();

    mailContent.sender = {'email':from};
    mailContent.receiver = {'email':to};
    mailContent.templateId = +templateId;
    mailContent.params = {
      'handyman_name':notificationDetails.handyman_name,
      'admin_name':notificationDetails.admin_name,
      'type':notificationDetails.type
    };   
    return (mailContent);
  } catch (err) {
    throw err;
  }
};

module.exports = {emailContent};