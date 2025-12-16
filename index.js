/**
 * Module Systems Demonstration - Entry Point
 * 
 * This file demonstrates the integration of both CommonJS and ES2015
 * module systems within a single Node.js application.
 */

// ============================================================================
// ES2015 Module Imports
// ============================================================================
import UserService from './src/userService.js';
import { validateEmail, validatePhone, validatePassword } from './src/validator.js';
import { validateEmail as checkEmailFormat } from './src/validator.js';

// ============================================================================
// CommonJS Module Imports (using createRequire for ES modules)
// ============================================================================
import { createRequire } from 'module';
const require = createRequire(import.meta.url);

const Calculator = require('./lib/calculator.cjs');
const { formatDate, capitalize, truncate } = require('./lib/utils.cjs');

// ============================================================================
// CommonJS Modules Demonstration
// ============================================================================
console.log('═══════════════════════════════════════════════════════════════');
console.log('           CommonJS Modules Demonstration');
console.log('═══════════════════════════════════════════════════════════════\n');

// Calculator (Default Export Example)
const calculator = new Calculator();
console.log('📊 Calculator Operations (Default Export):');
console.log(`   ${calculator.add(15, 27)} = 15 + 27`);
console.log(`   ${calculator.subtract(42, 18)} = 42 - 18`);
console.log(`   ${calculator.multiply(7, 8)} = 7 × 8`);
console.log(`   ${calculator.divide(144, 12)} = 144 ÷ 12`);

console.log('\n📜 Operation History:');
calculator.getHistory().forEach((op, index) => {
  console.log(`   ${index + 1}. ${op.operation}(${op.a}, ${op.b}) = ${op.result}`);
});

// Utility Functions (Named Exports Example)
console.log('\n🔧 Utility Functions (Named Exports):');
const sampleText = 'demonstrating commonjs named exports';
console.log(`   Original:     "${sampleText}"`);
console.log(`   Capitalized:  "${capitalize(sampleText)}"`);
console.log(`   Truncated:    "${truncate(sampleText, 25)}"`);
console.log(`   Formatted Date: ${formatDate(new Date())}`);

// ============================================================================
// ES2015 Modules Demonstration
// ============================================================================
console.log('\n═══════════════════════════════════════════════════════════════');
console.log('           ES2015 Modules Demonstration');
console.log('═══════════════════════════════════════════════════════════════\n');

// UserService (Default Export Example)
const userService = new UserService();
console.log('👤 User Service Operations (Default Export):');

const user1 = userService.createUser('John Doe', 'john.doe@example.com');
const user2 = userService.createUser('Jane Smith', 'jane.smith@example.com');

console.log('\n   Created Users:');
console.log(`   • ${user1.name} (ID: ${user1.id}) - ${user1.email}`);
console.log(`   • ${user2.name} (ID: ${user2.id}) - ${user2.email}`);

console.log(`\n   Total Users: ${userService.getUserCount()}`);

// Validator Functions (Named Exports Example)
console.log('\n✅ Validation Functions (Named Exports):');
const testCases = [
  { type: 'Email', value: 'test@example.com', validator: validateEmail },
  { type: 'Phone', value: '(555) 123-4567', validator: validatePhone },
  { type: 'Password', value: 'SecurePass123', validator: validatePassword }
];

testCases.forEach(({ type, value, validator }) => {
  const isValid = validator(value);
  const status = isValid ? '✓ Valid' : '✗ Invalid';
  console.log(`   ${type.padEnd(10)} "${value}" → ${status}`);
});

// Renaming Imports Example (ES2015 Feature)
console.log('\n🔄 Renamed Import Example:');
console.log(`   validateEmail as checkEmailFormat("user@domain.com"): ${checkEmailFormat('user@domain.com')}`);

// ============================================================================
// Integration Example: Combining Both Module Systems
// ============================================================================
console.log('\n═══════════════════════════════════════════════════════════════');
console.log('           Integration Example');
console.log('═══════════════════════════════════════════════════════════════\n');

const newUser = userService.createUser('Merdan Rejepov', 'merdan.rejepov@example.com');

if (validateEmail(newUser.email)) {
  console.log('✓ User created successfully with valid email');
  console.log(`   Name:     ${capitalize(newUser.name)}`);
  console.log(`   Email:    ${newUser.email}`);
  console.log(`   Created:  ${formatDate(newUser.createdAt)}`);
  console.log(`   User ID:  ${newUser.id}`);
} else {
  console.log('✗ User creation failed: Invalid email format');
}

console.log('\n✅ All modules working together successfully!');
console.log('═══════════════════════════════════════════════════════════════\n');
