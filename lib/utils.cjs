/**
 * Utility Functions - CommonJS Module (Named Exports)
 * 
 * Collection of string and date formatting utilities.
 * Demonstrates CommonJS named exports pattern.
 */

/**
 * Formats a date to a human-readable string
 * @param {Date|string} date - Date object or date string
 * @returns {string} Formatted date string
 */
const formatDate = (date) => {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
};

/**
 * Capitalizes the first letter of each word in a string
 * @param {string} str - Input string
 * @returns {string} String with each word capitalized
 */
const capitalize = (str) => {
  if (!str) return '';
  return str
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');
};

/**
 * Truncates a string to a specified length with ellipsis
 * @param {string} str - Input string
 * @param {number} length - Maximum length (default: 50)
 * @returns {string} Truncated string with ellipsis if needed
 */
const truncate = (str, length = 50) => {
  if (!str) return '';
  if (str.length <= length) return str;
  return str.substring(0, length) + '...';
};

module.exports = {
  formatDate,
  capitalize,
  truncate
};
