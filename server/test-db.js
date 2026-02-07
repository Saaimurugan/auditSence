const { User, Persona } = require('./models');
const bcrypt = require('bcryptjs');

async function testDB() {
  try {
    // Find the admin user
    const user = await User.findOne({ 
      where: { userId: 'ADMIN001' },
      include: [{ model: Persona }]
    });

    if (!user) {
      console.log('❌ User ADMIN001 not found in database!');
      console.log('Creating user now...');
      
      // Get or create organisation and persona first
      const { Organisation, Persona } = require('./models');
      
      let org = await Organisation.findOne({ where: { orgCode: 'ORG001' } });
      if (!org) {
        org = await Organisation.create({
          orgCode: 'ORG001',
          shortName: 'AuditSense',
          fullName: 'AuditSense Corporation',
          country: 'USA',
          city: 'New York',
          transactionCurrency: 'USD',
          primaryLanguage: 'en',
          financialYearStart: '01-Jan',
          financialYearEnd: '31-Dec',
          workingDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']
        });
      }

      let persona = await Persona.findOne({ where: { organisationId: org.id } });
      if (!persona) {
        persona = await Persona.create({
          organisationId: org.id,
          name: 'Administrator',
          role: 'Admin',
          requiresLicense: true
        });
      }

      // Create admin user
      const newUser = await User.create({
        userId: 'ADMIN001',
        username: 'System Administrator',
        password: 'kbsdkljjbsd234',
        email: 'admin@auditsense.com',
        mobile: '+1234567890',
        employeeId: 'EMP001',
        designation: 'System Administrator',
        personaId: persona.id,
        organisationId: org.id,
        isAdmin: true,
        isFirstLogin: true
      });
      
      console.log('✅ User created successfully!');
      console.log('User ID:', newUser.userId);
      console.log('Email:', newUser.email);
    } else {
      console.log('✅ User found in database!');
      console.log('User ID:', user.userId);
      console.log('Username:', user.username);
      console.log('Email:', user.email);
      console.log('Is Admin:', user.isAdmin);
      console.log('Is Active:', user.isActive);
      console.log('Is First Login:', user.isFirstLogin);
      
      // Test password
      const testPassword = 'kbsdkljjbsd234';
      const isMatch = await bcrypt.compare(testPassword, user.password);
      console.log('\n🔐 Password Test:');
      console.log('Testing password:', testPassword);
      console.log('Password matches:', isMatch ? '✅ YES' : '❌ NO');
      
      if (!isMatch) {
        console.log('\n⚠️  Password mismatch! Resetting password...');
        user.password = 'kbsdkljjbsd234';
        await user.save();
        console.log('✅ Password reset to: kbsdkljjbsd234');
      }
    }
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

testDB();
