const express = require('express');
const { Organisation, OrgStructureLevel } = require('../models');
const { auth, adminAuth } = require('../middleware/auth');

const router = express.Router();

// Get all organisations (public endpoint for login)
router.get('/public', async (req, res) => {
  try {
    const organisations = await Organisation.findAll({
      where: { isActive: true },
      attributes: ['id', 'shortName', 'fullName']
    });
    res.json(organisations);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all organisations
router.get('/', auth, async (req, res) => {
  try {
    const organisations = await Organisation.findAll({
      where: { isActive: true }
    });
    res.json(organisations);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create organisation
router.post('/', auth, adminAuth, async (req, res) => {
  try {
    const organisation = await Organisation.create(req.body);
    res.status(201).json(organisation);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get structure levels
router.get('/:id/levels', auth, async (req, res) => {
  try {
    const levels = await OrgStructureLevel.findAll({
      where: { 
        organisationId: req.params.id,
        isActive: true
      },
      order: [['levelNumber', 'ASC']]
    });
    res.json(levels);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create structure level
router.post('/:id/levels', auth, adminAuth, async (req, res) => {
  try {
    const level = await OrgStructureLevel.create({
      ...req.body,
      organisationId: req.params.id
    });
    res.status(201).json(level);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
