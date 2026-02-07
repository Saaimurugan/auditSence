const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Organisation = sequelize.define('Organisation', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  orgCode: {
    type: DataTypes.STRING(20),
    unique: true,
    allowNull: false
  },
  shortName: {
    type: DataTypes.STRING(50),
    allowNull: false
  },
  fullName: {
    type: DataTypes.STRING(50),
    allowNull: false
  },
  country: {
    type: DataTypes.STRING(50),
    allowNull: false
  },
  state: {
    type: DataTypes.STRING(50)
  },
  city: {
    type: DataTypes.STRING(50),
    allowNull: false
  },
  transactionCurrency: {
    type: DataTypes.STRING(10),
    allowNull: false
  },
  reportingCurrency: {
    type: DataTypes.STRING(10)
  },
  primaryLanguage: {
    type: DataTypes.STRING(20),
    defaultValue: 'en'
  },
  secondaryLanguage: {
    type: DataTypes.STRING(20)
  },
  logoUrl: {
    type: DataTypes.STRING(255)
  },
  financialYearStart: {
    type: DataTypes.STRING(10),
    defaultValue: '01-Jan'
  },
  financialYearEnd: {
    type: DataTypes.STRING(10),
    defaultValue: '31-Dec'
  },
  workingDays: {
    type: DataTypes.JSON,
    defaultValue: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']
  },
  isActive: {
    type: DataTypes.BOOLEAN,
    defaultValue: true
  }
}, {
  timestamps: true
});

module.exports = Organisation;
