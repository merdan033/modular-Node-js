/**
 * User Service - ES2015 Module (Default Export)
 * 
 * Service class for managing user data.
 * Demonstrates ES2015 default export pattern.
 */
class UserService {
  constructor() {
    this.users = [];
    this.nextId = 1;
  }

  /**
   * Creates a new user
   * @param {string} name - User's full name
   * @param {string} email - User's email address
   * @returns {Object} Created user object
   */
  createUser(name, email) {
    const user = {
      id: this.nextId++,
      name,
      email,
      createdAt: new Date().toISOString()
    };
    this.users.push(user);
    return user;
  }

  /**
   * Finds a user by their ID
   * @param {number} id - User ID
   * @returns {Object|null} User object if found, null otherwise
   */
  findUserById(id) {
    return this.users.find(user => user.id === id) || null;
  }

  /**
   * Retrieves all users
   * @returns {Array} Array of all user objects (shallow copy)
   */
  getAllUsers() {
    return [...this.users];
  }

  /**
   * Deletes a user by their ID
   * @param {number} id - User ID
   * @returns {Object|null} Deleted user object if found, null otherwise
   */
  deleteUser(id) {
    const index = this.users.findIndex(user => user.id === id);
    if (index !== -1) {
      return this.users.splice(index, 1)[0];
    }
    return null;
  }

  /**
   * Gets the total number of users
   * @returns {number} Total user count
   */
  getUserCount() {
    return this.users.length;
  }
}

export default UserService;
