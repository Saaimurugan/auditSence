/**
 * Test script to verify login functionality
 * Run this after starting the server to test the login endpoint
 */

const axios = require('axios');

const BASE_URL = 'http://localhost:5000/api';

async function testLogin() {
  console.log('========================================');
  console.log('Testing Login Functionality');
  console.log('========================================\n');

  try {
    // Test 1: Health check
    console.log('Test 1: Server Health Check');
    try {
      const healthResponse = await axios.get('http://localhost:5000/health');
      console.log('✅ Server is running');
      console.log('   Response:', healthResponse.data);
    } catch (error) {
      console.log('❌ Server is not running');
      console.log('   Please start the server with: npm run dev');
      process.exit(1);
    }

    // Test 2: Fetch organizations
    console.log('\nTest 2: Fetch Organizations (Public Endpoint)');
    try {
      const orgsResponse = await axios.get(`${BASE_URL}/organisations/public`);
      console.log('✅ Organizations endpoint working');
      console.log('   Organizations found:', orgsResponse.data.length);
      orgsResponse.data.forEach(org => {
        console.log(`   - ${org.shortName} (${org.fullName})`);
      });
    } catch (error) {
      console.log('❌ Failed to fetch organizations');
      console.log('   Error:', error.message);
    }

    // Test 3: Login with correct credentials
    console.log('\nTest 3: Login with Correct Credentials');
    try {
      const loginResponse = await axios.post(`${BASE_URL}/auth/login`, {
        organisationName: 'AuditSense',
        userId: 'ADMIN001',
        password: 'kbsdkljjbsd234',
        authenticationCode: '123456'
      });
      console.log('✅ Login successful');
      console.log('   User:', loginResponse.data.user.username);
      console.log('   User ID:', loginResponse.data.user.userId);
      console.log('   Is Admin:', loginResponse.data.user.isAdmin);
      console.log('   Is First Login:', loginResponse.data.user.isFirstLogin);
      console.log('   Token received:', loginResponse.data.token ? 'Yes' : 'No');
    } catch (error) {
      console.log('❌ Login failed');
      console.log('   Error:', error.response?.data?.error || error.message);
      console.log('\n   Possible issues:');
      console.log('   - Database not seeded (run: node server/scripts/seed.js)');
      console.log('   - Wrong credentials');
      console.log('   - Organization not found');
    }

    // Test 4: Login with wrong credentials
    console.log('\nTest 4: Login with Wrong Credentials (Should Fail)');
    try {
      await axios.post(`${BASE_URL}/auth/login`, {
        organisationName: 'AuditSense',
        userId: 'ADMIN001',
        password: 'wrongpassword',
        authenticationCode: '123456'
      });
      console.log('❌ Login should have failed but succeeded');
    } catch (error) {
      console.log('✅ Login correctly rejected');
      console.log('   Error:', error.response?.data?.error);
    }

    // Test 5: Login with wrong organization
    console.log('\nTest 5: Login with Wrong Organization (Should Fail)');
    try {
      await axios.post(`${BASE_URL}/auth/login`, {
        organisationName: 'WrongOrg',
        userId: 'ADMIN001',
        password: 'kbsdkljjbsd234',
        authenticationCode: '123456'
      });
      console.log('❌ Login should have failed but succeeded');
    } catch (error) {
      console.log('✅ Login correctly rejected');
      console.log('   Error:', error.response?.data?.error);
    }

    // Test 6: Login with invalid MFA code
    console.log('\nTest 6: Login with Invalid MFA Code (Should Fail)');
    try {
      await axios.post(`${BASE_URL}/auth/login`, {
        organisationName: 'AuditSense',
        userId: 'ADMIN001',
        password: 'kbsdkljjbsd234',
        authenticationCode: '12345' // Only 5 digits
      });
      console.log('❌ Login should have failed but succeeded');
    } catch (error) {
      console.log('✅ Login correctly rejected');
      console.log('   Error:', error.response?.data?.error);
    }

    console.log('\n========================================');
    console.log('All Tests Completed!');
    console.log('========================================\n');

    console.log('Login Credentials:');
    console.log('  Organization: AuditSense');
    console.log('  User ID: ADMIN001');
    console.log('  Password: kbsdkljjbsd234');
    console.log('  Auth Code: 123456 (any 6 digits)\n');

    process.exit(0);
  } catch (error) {
    console.error('\n❌ Unexpected error:', error.message);
    process.exit(1);
  }
}

testLogin();
