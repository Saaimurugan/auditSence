const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const OrgStructureLevel = sequelize.define('OrgStructureLevel', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  organisationId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'Organisations',
      key: 'id'
    }
  },
  levelNumber: {
    type: DataTypes.INTEGER,
    allowNull: false,
    validate: {
      min: 1,
      max: 10
    }
  },
  shortName: {
    type: DataTypes.STRING(10),
    allowNull: false
  },
  fullName: {
    type: DataTypes.STRING(35),
    allowNull: false
  },
  isActive: {
    type: DataTypes.BOOLEAN,
    defaultValue: true
  }
}, {
  timestamps: true,
  indexes: [
    {
      unique: true,
      fields: ['organisationId', 'levelNumber']
    }
  ]
});

module.exports = OrgStructureLevel;
