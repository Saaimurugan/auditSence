/**
 * Script to create temporary admin credentials
 * Usage: node server/scripts/createTempAdmin.js <organisationId>
 * 
 * This generates a temporary admin user with format ADMIN xxx
 * The credentials are for one-time use only and must be changed on first login
 */

const { User, Organisation } = require('../models');
const crypto = require('crypto');

async function createTempAdmin(organisationId) {
  try {
    // Verify organization exists
    const organisation = await Organisation.findByPk(organisationId);
    if (!organisation) {
      console.error(`Organization with ID ${organisationId} not found`);
      process.exit(1);
    }

    // Generate random 3-digit suffix
    const suffix = Math.floor(100 + Math.random() * 900);
    const tempUserId = `ADMIN${suffix}`;
    
    // Generate temporary password
    const tempPassword = crypto.randomBytes(8).toString('hex').toUpperCase();

    // Check if userId already exists
    const existingUser = await User.findOne({ where: { userId: tempUserId } });
    if (existingUser) {
      console.log('User ID already exists, generating new one...');
      return createTempAdmin(organisationId);
    }

    // Create temporary admin user
    const user = await User.create({
      userId: tempUserId,
      username: `Temporary Admin ${suffix}`,
      password: tempPassword,
      email: `admin${suffix}@temp.auditsense.local`,
      organisationId: organisationId,
      isAdmin: true,
      isActive: true,
      isFirstLogin: true,
      requiresPasswordChange: true
    });

    console.log('\n========================================');
    console.log('TEMPORARY ADMIN CREDENTIALS CREATED');
    console.log('========================================');
    console.log(`Organization: ${organisation.shortName}`);
    console.log(`User ID: ${tempUserId}`);
    console.log(`Password: ${tempPassword}`);
    console.log('========================================');
    console.log('\nIMPORTANT:');
    console.log('- These credentials are for ONE-TIME USE ONLY');
    console.log('- User MUST change credentials on first login');
    console.log('- User MUST select admin status during setup');
    console.log('========================================\n');

    return user;
  } catch (error) {
    console.error('Error creating temporary admin:', error);
    process.exit(1);
  }
}

// Get organisation ID from command line
const organisationId = process.argv[2];

if (!organisationId) {
  console.error('Usage: node createTempAdmin.js <organisationId>');
  console.error('Example: node createTempAdmin.js 1');
  process.exit(1);
}

createTempAdmin(parseInt(organisationId))
  .then(() => process.exit(0))
  .catch(error => {
    console.error(error);
    process.exit(1);
  });
