const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const { User, Persona, Organisation } = require('../models');
const { auth, adminAuth } = require('../middleware/auth');

// Get all users
router.get('/', auth, async (req, res) => {
  try {
    const users = await User.findAll({
      include: [
        {
          model: Persona,
          attributes: ['id', 'name']
        },
        {
          model: User,
          as: 'ReportingManager',
          attributes: ['id', 'username', 'userId']
        },
        {
          model: Organisation,
          attributes: ['id', 'shortName']
        }
      ],
      attributes: { exclude: ['password'] },
      order: [['username', 'ASC']]
    });

    res.json(users);
  } catch (error) {
    console.error('Error fetching users:', error);
    res.status(500).json({ error: 'Failed to fetch users' });
  }
});

// Get single user
router.get('/:id', auth, async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id, {
      include: [
        {
          model: Persona,
          attributes: ['id', 'name']
        },
        {
          model: User,
          as: 'ReportingManager',
          attributes: ['id', 'username', 'userId', 'email']
        },
        {
          model: Organisation,
          attributes: ['id', 'shortName', 'fullName']
        }
      ],
      attributes: { exclude: ['password'] }
    });

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json(user);
  } catch (error) {
    console.error('Error fetching user:', error);
    res.status(500).json({ error: 'Failed to fetch user' });
  }
});

// Create user
router.post('/', auth, adminAuth, async (req, res) => {
  try {
    const {
      userId,
      username,
      email,
      mobile,
      whatsappEnabled,
      designation,
      personaId,
      reportingManagerId,
      organisationId,
      locationId,
      isActive,
      requiresPasswordChange
    } = req.body;

    // Check if userId already exists
    const existingUser = await User.findOne({ where: { userId } });
    if (existingUser) {
      return res.status(400).json({ error: 'User ID already exists' });
    }

    // Check if email already exists
    const existingEmail = await User.findOne({ where: { email } });
    if (existingEmail) {
      return res.status(400).json({ error: 'Email already exists' });
    }

    // Generate temporary password
    const tempPassword = Math.random().toString(36).slice(-8) + Math.random().toString(36).slice(-8).toUpperCase();
    const hashedPassword = await bcrypt.hash(tempPassword, 10);

    const user = await User.create({
      userId,
      username,
      password: hashedPassword,
      email,
      mobile,
      whatsappEnabled: whatsappEnabled || false,
      designation,
      personaId,
      reportingManagerId: reportingManagerId || null,
      organisationId,
      locationId: locationId || null,
      isActive: isActive !== undefined ? isActive : true,
      requiresPasswordChange: requiresPasswordChange !== undefined ? requiresPasswordChange : true,
      isAdmin: false
    });

    // TODO: Send email with temporary password
    console.log(`Temporary password for ${userId}: ${tempPassword}`);

    // Return user without password
    const userResponse = await User.findByPk(user.id, {
      include: [
        { model: Persona, attributes: ['id', 'name'] },
        { model: Organisation, attributes: ['id', 'shortName'] }
      ],
      attributes: { exclude: ['password'] }
    });

    res.status(201).json({
      user: userResponse,
      tempPassword // Remove this in production, only send via email
    });
  } catch (error) {
    console.error('Error creating user:', error);
    res.status(500).json({ error: 'Failed to create user' });
  }
});

// Update user
router.put('/:id', auth, adminAuth, async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id);
    
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    const {
      username,
      email,
      mobile,
      whatsappEnabled,
      designation,
      personaId,
      reportingManagerId,
      organisationId,
      locationId,
      isActive
    } = req.body;

    // Check if new email conflicts with another user
    if (email && email !== user.email) {
      const existing = await User.findOne({ where: { email } });
      if (existing) {
        return res.status(400).json({ error: 'Email already exists' });
      }
    }

    await user.update({
      username: username || user.username,
      email: email || user.email,
      mobile: mobile !== undefined ? mobile : user.mobile,
      whatsappEnabled: whatsappEnabled !== undefined ? whatsappEnabled : user.whatsappEnabled,
      designation: designation !== undefined ? designation : user.designation,
      personaId: personaId || user.personaId,
      reportingManagerId: reportingManagerId !== undefined ? reportingManagerId : user.reportingManagerId,
      organisationId: organisationId || user.organisationId,
      locationId: locationId !== undefined ? locationId : user.locationId,
      isActive: isActive !== undefined ? isActive : user.isActive
    });

    const updatedUser = await User.findByPk(user.id, {
      include: [
        { model: Persona, attributes: ['id', 'name'] },
        { model: Organisation, attributes: ['id', 'shortName'] }
      ],
      attributes: { exclude: ['password'] }
    });

    res.json(updatedUser);
  } catch (error) {
    console.error('Error updating user:', error);
    res.status(500).json({ error: 'Failed to update user' });
  }
});

// Deactivate user
router.delete('/:id', auth, adminAuth, async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id);
    
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    // Don't allow deactivating yourself
    if (user.id === req.user.id) {
      return res.status(400).json({ error: 'Cannot deactivate your own account' });
    }

    await user.update({ isActive: false });
    res.json({ message: 'User deactivated successfully' });
  } catch (error) {
    console.error('Error deactivating user:', error);
    res.status(500).json({ error: 'Failed to deactivate user' });
  }
});

// Reset user password
router.post('/:id/reset-password', auth, adminAuth, async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id);
    
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    // Generate new temporary password
    const tempPassword = Math.random().toString(36).slice(-8) + Math.random().toString(36).slice(-8).toUpperCase();
    const hashedPassword = await bcrypt.hash(tempPassword, 10);

    await user.update({
      password: hashedPassword,
      requiresPasswordChange: true
    });

    // TODO: Send email with new temporary password
    console.log(`New temporary password for ${user.userId}: ${tempPassword}`);

    res.json({
      message: 'Password reset successfully',
      tempPassword // Remove this in production, only send via email
    });
  } catch (error) {
    console.error('Error resetting password:', error);
    res.status(500).json({ error: 'Failed to reset password' });
  }
});

module.exports = router;
