const model = require('../../models/db-connection');

/**
 * Delete handyman account
 * Validates if handyman has any active bookings with the booking_status (Pending,Accepted,Completed)
 * If there is no active bookings update the is_active status as false in handyman_info entity.
 *
 * @param {integer} handyman_id - Unique id for the handyman
 * @returns {string} message - Deletion message
 */
const deleteAccount = async (handyman_id) => {
  try {
    // Initialize the DB model
    const db = await model.initializeModels();

    // Fetch bookings that belong to this handyman using handyman_id.
    const bookingDetails = await db.booking.findAll({
      'raw':true,
      'include':[
        {
          'model':db.handymanServices,
          'as':'handymanServices',
          'required':true,
          'where':{handyman_id}
        },
        {
          'model':db.invoiceDetails,
          'as':'invoices',
          'required':false
        }
      ],
      'where':{'booking_status':['Pending', 'Accepted', 'Completed']}
    });

    // Check for any active bookings that block account deletion
    const hasActiveBooking = bookingDetails.some(booking => {
      const {booking_status} = booking;

      // Booking is still active (Pending or Accepted)
      if (['Pending', 'Accepted'].includes(booking_status)) return true;

      // Booking is Completed but has no invoice or unpaid invoice
      if (booking_status === 'Completed') {
        const invoiceExists = booking['invoices.invoice_id'] !== null;

        const isPaid = booking['invoices.payment_status'] === 'Paid';

        if (!invoiceExists || !isPaid) return true;
      }

      return false;
    });

    // If any active booking is present throws an error.
    if (hasActiveBooking) throw {'status':400, 'message':'Kindly complete or cancel your active booking before proceeding with account deletion.'};
    
    // All checks passed, update handyman as inactive
    await db.handymanInfo.update(
      {'is_active':false},
      {'where':{handyman_id}}
    );

    return {'message':'Your account has been deleted.'};

  } catch (err) {
    throw err;
  }
};

module.exports = {deleteAccount};