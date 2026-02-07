const sequelize = require('../config/database');
const User = require('./User');
const Organisation = require('./Organisation');
const OrgStructureLevel = require('./OrgStructureLevel');
const Exception = require('./Exception');
const Persona = require('./Persona');

// Define associations
Organisation.hasMany(User, { foreignKey: 'organisationId' });
User.belongsTo(Organisation, { foreignKey: 'organisationId' });

Persona.hasMany(User, { as: 'Users', foreignKey: 'personaId' });
User.belongsTo(Persona, { foreignKey: 'personaId' });

User.hasMany(User, { as: 'Subordinates', foreignKey: 'reportingManagerId' });
User.belongsTo(User, { as: 'ReportingManager', foreignKey: 'reportingManagerId' });

Organisation.hasMany(OrgStructureLevel, { foreignKey: 'organisationId' });
OrgStructureLevel.belongsTo(Organisation, { foreignKey: 'organisationId' });

Exception.belongsTo(User, { as: 'AssignedTo', foreignKey: 'assignedToId' });
Exception.belongsTo(User, { as: 'CreatedBy', foreignKey: 'createdById' });

module.exports = {
  sequelize,
  User,
  Organisation,
  OrgStructureLevel,
  Exception,
  Persona
};
