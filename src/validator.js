/**
 * Validation Utilities - ES2015 Module (Named Exports)
 * 
 * Collection of validation functions for common data types.
 * Demonstrates ES2015 named exports pattern.
 */

/**
 * Validates an email address format
 * @param {string} email - Email address to validate
 * @returns {boolean} True if email format is valid
 */
export const validateEmail = (email) => {
  if (!email || typeof email !== 'string') return false;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Validates a phone number format
 * @param {string} phone - Phone number to validate
 * @returns {boolean} True if phone format is valid (at least 10 digits)
 */
export const validatePhone = (phone) => {
  if (!phone || typeof phone !== 'string') return false;
  const phoneRegex = /^[\d\s\-\(\)]+$/;
  const digitCount = phone.replace(/\D/g, '').length;
  return phoneRegex.test(phone) && digitCount >= 10;
};

/**
 * Validates a password strength
 * Requirements: minimum 8 characters, at least one uppercase,
 * one lowercase, and one digit
 * @param {string} password - Password to validate
 * @returns {boolean} True if password meets requirements
 */
export const validatePassword = (password) => {
  if (!password || typeof password !== 'string') return false;
  return password.length >= 8 &&
         /[A-Z]/.test(password) &&
         /[a-z]/.test(password) &&
         /[0-9]/.test(password);
};
