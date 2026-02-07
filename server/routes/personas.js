const express = require('express');
const router = express.Router();
const { Persona, User } = require('../models');
const { auth, adminAuth } = require('../middleware/auth');

// Get all personas
router.get('/', auth, async (req, res) => {
  try {
    const personas = await Persona.findAll({
      include: [{
        model: User,
        as: 'Users',
        attributes: ['id']
      }],
      order: [['name', 'ASC']]
    });

    // Add user count to each persona
    const personasWithCount = personas.map(persona => ({
      ...persona.toJSON(),
      userCount: persona.Users ? persona.Users.length : 0
    }));

    res.json(personasWithCount);
  } catch (error) {
    console.error('Error fetching personas:', error);
    res.status(500).json({ error: 'Failed to fetch personas' });
  }
});

// Get single persona
router.get('/:id', auth, async (req, res) => {
  try {
    const persona = await Persona.findByPk(req.params.id, {
      include: [{
        model: User,
        as: 'Users',
        attributes: ['id', 'username', 'userId', 'email']
      }]
    });

    if (!persona) {
      return res.status(404).json({ error: 'Persona not found' });
    }

    res.json(persona);
  } catch (error) {
    console.error('Error fetching persona:', error);
    res.status(500).json({ error: 'Failed to fetch persona' });
  }
});

// Create persona
router.post('/', auth, adminAuth, async (req, res) => {
  try {
    const { name, description, requiresLicense, isActive } = req.body;

    // Check if persona name already exists
    const existing = await Persona.findOne({ where: { name } });
    if (existing) {
      return res.status(400).json({ error: 'Persona name already exists' });
    }

    const persona = await Persona.create({
      name,
      description,
      requiresLicense: requiresLicense || false,
      isActive: isActive !== undefined ? isActive : true
    });

    res.status(201).json(persona);
  } catch (error) {
    console.error('Error creating persona:', error);
    res.status(500).json({ error: 'Failed to create persona' });
  }
});

// Update persona
router.put('/:id', auth, adminAuth, async (req, res) => {
  try {
    const persona = await Persona.findByPk(req.params.id);
    
    if (!persona) {
      return res.status(404).json({ error: 'Persona not found' });
    }

    const { name, description, requiresLicense, isActive } = req.body;

    // Check if new name conflicts with another persona
    if (name && name !== persona.name) {
      const existing = await Persona.findOne({ where: { name } });
      if (existing) {
        return res.status(400).json({ error: 'Persona name already exists' });
      }
    }

    await persona.update({
      name: name || persona.name,
      description: description !== undefined ? description : persona.description,
      requiresLicense: requiresLicense !== undefined ? requiresLicense : persona.requiresLicense,
      isActive: isActive !== undefined ? isActive : persona.isActive
    });

    res.json(persona);
  } catch (error) {
    console.error('Error updating persona:', error);
    res.status(500).json({ error: 'Failed to update persona' });
  }
});

// Deactivate persona
router.delete('/:id', auth, adminAuth, async (req, res) => {
  try {
    const persona = await Persona.findByPk(req.params.id);
    
    if (!persona) {
      return res.status(404).json({ error: 'Persona not found' });
    }

    // Check if persona has active users
    const userCount = await User.count({
      where: { personaId: req.params.id, isActive: true }
    });

    if (userCount > 0) {
      return res.status(400).json({ 
        error: `Cannot deactivate persona. ${userCount} active user(s) are assigned to this persona.` 
      });
    }

    await persona.update({ isActive: false });
    res.json({ message: 'Persona deactivated successfully' });
  } catch (error) {
    console.error('Error deactivating persona:', error);
    res.status(500).json({ error: 'Failed to deactivate persona' });
  }
});

module.exports = router;
