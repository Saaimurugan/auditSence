const express = require('express');
const { Exception, User } = require('../models');
const { auth } = require('../middleware/auth');
const { Op } = require('sequelize');

const router = express.Router();

// Get dashboard metrics
router.get('/dashboard', auth, async (req, res) => {
  try {
    const userId = req.user.id;
    
    const assigned = await Exception.count({
      where: { assignedToId: userId, statusId: { [Op.ne]: 5 } }
    });
    
    const inProcess = await Exception.count({
      where: { assignedToId: userId, statusId: 1 }
    });
    
    const closedByAuditee = await Exception.count({
      where: { assignedToId: userId, statusId: 2 }
    });
    
    const closedByAuditor = await Exception.count({
      where: { createdById: userId, statusId: 5 }
    });

    res.json({
      assigned,
      inProcess,
      closedByAuditee,
      closedByAuditor
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get exceptions list
router.get('/', auth, async (req, res) => {
  try {
    const { status, search } = req.query;
    const where = {};
    
    if (status) where.statusId = status;
    if (search) where.exceptionId = { [Op.like]: `%${search}%` };

    const exceptions = await Exception.findAll({
      where,
      include: [
        { model: User, as: 'AssignedTo', attributes: ['username', 'email'] },
        { model: User, as: 'CreatedBy', attributes: ['username', 'email'] }
      ],
      order: [['createdAt', 'DESC']]
    });
    
    res.json(exceptions);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create manual exception
router.post('/', auth, async (req, res) => {
  try {
    const exceptionId = `EXC${Date.now()}`;
    const exception = await Exception.create({
      ...req.body,
      exceptionId,
      createdById: req.user.id,
      isManual: true
    });
    
    res.status(201).json(exception);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update exception
router.put('/:id', auth, async (req, res) => {
  try {
    const exception = await Exception.findByPk(req.params.id);
    if (!exception) {
      return res.status(404).json({ error: 'Exception not found' });
    }
    
    await exception.update(req.body);
    res.json(exception);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
