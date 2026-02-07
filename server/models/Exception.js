const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Exception = sequelize.define('Exception', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  exceptionId: {
    type: DataTypes.STRING(50),
    unique: true,
    allowNull: false
  },
  organisationId: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  statusId: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  classificationId: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  riskLevelId: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  assignedToId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'Users',
      key: 'id'
    }
  },
  createdById: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'Users',
      key: 'id'
    }
  },
  responseDueDate: {
    type: DataTypes.DATE,
    allowNull: false
  },
  exceptionData: {
    type: DataTypes.TEXT
  },
  auditorNotes: {
    type: DataTypes.TEXT
  },
  attachments: {
    type: DataTypes.JSON,
    defaultValue: []
  },
  isManual: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  },
  closedAt: {
    type: DataTypes.DATE
  },
  closedById: {
    type: DataTypes.INTEGER
  }
}, {
  timestamps: true
});

module.exports = Exception;
