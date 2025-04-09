const cron = require('node-cron');

const {updateBookingStatusToExpired} = require('./update-booking-status-to-expired');

/**
 * Scheduled job is set to run every day at midnight in UTC
 * Timezone is set to UTC
 * Schedule is set to run the job automatically
 * @throws {error} - Throws error if job scheduling fails. 
 */
const updateBookingStatusJob = cron.schedule('0 0 * * *', async () => {
  try {
    // eslint-disable-next-line no-console
    console.log('Running job to update booking status to expired');
    await updateBookingStatusToExpired();
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error in updateBookingStatusJob:', error);
    throw error;
  }
},
{
  'scheduled':true, 
  'timezone':'UTC'
}
);

/**
 * Starts all scheduled jobs.
 */
const jobScheduler = () => {
  updateBookingStatusJob;
};

module.exports = {jobScheduler};
