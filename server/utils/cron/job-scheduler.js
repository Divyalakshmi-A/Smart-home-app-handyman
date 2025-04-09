const cron = require('node-cron');

const {updateBookingStatusToExpired} = require('./update-booking-status-to-expired');

/**
 * Schedule a cron job to update booking status every day at 12:00AM from 'Pending' to 'Expired'
 * The staus of booking is updated by calling updateBookingStatusToExpired function 
 * Timezone is set to UTC
 * Schedule is set to run the job automatically
 * @throws {error} - Throws error if job scheduling fails. 
 */
const updateBookingStatusJobToExpired = () => {
  cron.schedule('*/10 * * * * *', async () => {
    try {
      // eslint-disable-next-line no-console
      console.log('Running job to update booking status to expired');
      await updateBookingStatusToExpired();
    } catch (error) {
      // eslint-disable-next-line no-console
      console.error('Error in updateBookingStatusJob:', error);
    }
  },
  {
    'scheduled':true,
    'timezone':'UTC'
  });
};

/**
 * Starts all scheduled jobs.
 */
const jobScheduler = () => {
  updateBookingStatusJobToExpired();
};

module.exports = {jobScheduler};
