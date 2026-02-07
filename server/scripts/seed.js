const { sequelize, User, Organisation, Persona } = require('../models');
require('dotenv').config();

async function seed() {
  try {
    await sequelize.sync({ force: true });
    console.log('Database synced');

    // Create default organisation
    const org = await Organisation.create({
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

    // Create default personas
    const adminPersona = await Persona.create({
      name: 'Administrator',
      description: 'System administrator with full access',
      requiresLicense: true,
      isActive: true
    });

    const auditorPersona = await Persona.create({
      name: 'Auditor',
      description: 'Internal auditor who creates and manages exceptions',
      requiresLicense: true,
      isActive: true
    });

    const auditeePersona = await Persona.create({
      name: 'Auditee',
      description: 'User who responds to audit exceptions',
      requiresLicense: false,
      isActive: true
    });

    const managerPersona = await Persona.create({
      name: 'Manager',
      description: 'Department manager who reviews exceptions',
      requiresLicense: true,
      isActive: true
    });

    const ceoPersona = await Persona.create({
      name: 'CEO',
      description: 'Chief Executive Officer with oversight access',
      requiresLicense: true,
      isActive: true
    });

    // Create default admin user
    await User.create({
      userId: 'ADMIN001',
      username: 'System Administrator',
      password: 'kbsdkljjbsd234',
      email: 'admin@auditsense.com',
      mobile: '+1234567890',
      employeeId: 'EMP001',
      designation: 'System Administrator',
      personaId: adminPersona.id,
      organisationId: org.id,
      isAdmin: true,
      isFirstLogin: true
    });

    console.log('Seed data created successfully');
    console.log('Default credentials: ADMIN001 / kbsdkljjbsd234');
    process.exit(0);
  } catch (error) {
    console.error('Seed error:', error);
    process.exit(1);
  }
}

seed();
