const model = require('../../models/db-connection');
const accept = require('../../utils/handyman/accept-service-booking');
const reject = require('../../utils/handyman/reject-service-booking');
const cancel = require('../../utils/handyman/cancel-service-booking');
const notification = require('../../utils/notification/notificationEmitter');
const inAppNotification = require('../../utils/events/store-in-app-notification');

/**
 * Updates the status of a service booking based on the handyman's action.
 * @param {number} booking_id - The ID of the service booking.
 * @param {number} handyman_id - The ID of the handyman performing the action.
 * @param {string} status - The new status of the booking (Accepted, Rejected, Cancelled).
 * @param {string} [comment] - Optional comment for rejection or cancellation.
 * @returns {Promise<Object>} - A promise resolving to the response of the status update.
 * @throws {Object} - Throws an error if the update fails.
 */
const updateServiceBookingStatus = async (booking_id, handyman_id, status, comment) => {
  try {
    // Initialize database models
    const db = await model.initializeModels();

    // Fetch existing service booking details and extract raw json data
    const existingServiceBookingDetails = await db.booking.findOne({
      'attributes':['booking_status', 'service_id', 'service_date', 'user_id', 'title'],
      'where':{booking_id},
      'raw':true
    });

    // Validate if the booking exists
    if (!existingServiceBookingDetails) throw {'status':404, 'message':'Invalid booking id'};

    // Check if the handyman is associated with this service booking
    const checkIfBookingIsValid = await db.handymanServices.findOne({
      'where':{
        'service_id':existingServiceBookingDetails.service_id,
        'handyman_id':handyman_id
      }
    });

    if (!checkIfBookingIsValid) throw {'status':404, 'message':'This service booking is not for you.'};

    // Get the current booking status
    const currentBookingStatus = existingServiceBookingDetails.booking_status;

    // Get the booking date and time
    const serviceDate = existingServiceBookingDetails.service_date;

    let response, title, message;

    // Handle different status updates ("Accepted", "Rejected", "Cancelled")
    switch (status) {
    case 'Accepted':
      // Allow accepting only if current status is 'Pending'
      if (currentBookingStatus === 'Pending') {
        response = await accept.acceptServiceBooking(booking_id, serviceDate, status, db, handyman_id, existingServiceBookingDetails.user_id);

        title = 'Booking Accepted';
        message = `Booking #${booking_id} has been Accepted for your request: ${existingServiceBookingDetails.title}`;

        // Send push notification
        notification.notificationEmitter(existingServiceBookingDetails.user_id, 'Booking Accepted', `Booking #${booking_id} has been accepted for your request`);      
      } else if (currentBookingStatus === 'Accepted') throw {'status':400, 'message':'Service booking is already accepted'};
      else throw {'status':400, 'message':'Service booking cannot be accepted.'};
      break;

    case 'Rejected':
      // Allow rejecting only if current status is 'Pending'
      if (currentBookingStatus === 'Pending') {
        response = await reject.rejectServiceBooking(booking_id, status, db, comment);
        
        title = 'Booking Rejected';
        message = `Booking #${booking_id} has been rejected for your request: ${existingServiceBookingDetails.title}`;

        // Send push notification
        notification.notificationEmitter(existingServiceBookingDetails.user_id, 'Booking Rejected', `Booking #${booking_id} has been rejected for your request`);
      } else if (currentBookingStatus === 'Rejected') throw {'status':400, 'message':'Service booking is already rejected'};
      else throw {'status':400, 'message':'Service booking cannot be rejected.'};
      break;

    case 'Cancelled':
      // Allow cancelling only if current status is 'Accepted'
      if (currentBookingStatus === 'Accepted') {
        response = await cancel.cancelServiceBooking(booking_id, status, db, comment);

        title = 'Booking Cancelled';
        message = `Booking #${booking_id} has been cancelled for your request: ${existingServiceBookingDetails.title}`;

        // Send push notification
        notification.notificationEmitter(existingServiceBookingDetails.user_id, 'Booking Cancelled', `Booking #${booking_id} has been cancelled for your request`);
      } else if (currentBookingStatus === 'Cancelled') throw {'status':400, 'message':'Service booking is already cancelled'};
      else throw {'status':400, 'message':'Service booking cannot be cancelled.'};
      break;

    default:
      break;
    }

    // Emit an in-app notification event to notify the assigned handyman about a service cancellation/completion.
    inAppNotification.InAppNotificationEmitter.emit('start', {
      booking_id,
      'recipient_id':existingServiceBookingDetails.user_id,
      'recipient_type':'User',
      title,
      message,
      // eslint-disable-next-line no-inline-comments, line-comment-position
      'retryCount':0 // Initialize retry count as 0
    });
    
   
    return response;
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error while updating service booking status', error);
    throw error;
  }
};

module.exports = {updateServiceBookingStatus};