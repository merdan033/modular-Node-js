/**
 * Calculator Class - CommonJS Module (Default Export)
 * 
 * A simple calculator with operation history tracking.
 * Demonstrates CommonJS default export pattern.
 */
class Calculator {
  constructor() {
    this.history = [];
  }

  /**
   * Adds two numbers
   * @param {number} a - First number
   * @param {number} b - Second number
   * @returns {number} Sum of a and b
   */
  add(a, b) {
    const result = a + b;
    this.history.push({ operation: 'add', a, b, result });
    return result;
  }

  /**
   * Subtracts two numbers
   * @param {number} a - First number
   * @param {number} b - Second number
   * @returns {number} Difference of a and b
   */
  subtract(a, b) {
    const result = a - b;
    this.history.push({ operation: 'subtract', a, b, result });
    return result;
  }

  /**
   * Multiplies two numbers
   * @param {number} a - First number
   * @param {number} b - Second number
   * @returns {number} Product of a and b
   */
  multiply(a, b) {
    const result = a * b;
    this.history.push({ operation: 'multiply', a, b, result });
    return result;
  }

  /**
   * Divides two numbers
   * @param {number} a - Dividend
   * @param {number} b - Divisor
   * @returns {number} Quotient of a and b
   * @throws {Error} Throws error if divisor is zero
   */
  divide(a, b) {
    if (b === 0) {
      throw new Error('Division by zero is not allowed');
    }
    const result = a / b;
    this.history.push({ operation: 'divide', a, b, result });
    return result;
  }

  /**
   * Retrieves the operation history
   * @returns {Array} Array of operation objects
   */
  getHistory() {
    return [...this.history];
  }

  /**
   * Clears the operation history
   */
  clearHistory() {
    this.history = [];
  }
}

module.exports = Calculator;
