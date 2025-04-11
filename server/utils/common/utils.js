/**
 * Sleeps for a specified number of milliseconds.
 * @param {number} ms 
 */
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

module.exports = {delay};