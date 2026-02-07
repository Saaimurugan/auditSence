const express = require('express');
const jwt = require('jsonwebtoken');
const { User, Persona, Organisation } = require('../models');
const { auth } = require('../middleware/auth');

const router = express.Router();

// Login
router.post('/login', async (req, res) => {
  try {
    const { userId, password, organisationName, authenticationCode } = req.body;
    console.log('Login attempt:', { userId, organisationName, passwordLength: password?.length });

    // Validate organization
    const organisation = await Organisation.findOne({
      where: { shortName: organisationName, isActive: true }
    });

    if (!organisation) {
      console.log('Login failed: Organization not found');
      return res.status(401).json({ error: 'Invalid organization' });
    }

    const user = await User.findOne({ 
      where: { userId, organisationId: organisation.id },
      include: [{ model: Persona }]
    });

    console.log('User found:', user ? 'YES' : 'NO');
    if (user) {
      console.log('User active:', user.isActive);
    }

    if (!user || !user.isActive) {
      console.log('Login failed: User not found or inactive');
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const isMatch = await user.comparePassword(password);
    console.log('Password match:', isMatch);
    
    if (!isMatch) {
      console.log('Login failed: Password mismatch');
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // TODO: Validate MFA authentication code
    // For now, we'll accept any 6-digit code
    if (!authenticationCode || authenticationCode.length !== 6) {
      return res.status(401).json({ error: 'Invalid authentication code' });
    }

    const token = jwt.sign(
      { id: user.id, userId: user.userId, organisationId: organisation.id },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRE }
    );

    await user.update({ lastLogin: new Date() });

    res.json({
      token,
      user: {
        id: user.id,
        userId: user.userId,
        username: user.username,
        email: user.email,
        isAdmin: user.isAdmin,
        isFirstLogin: user.isFirstLogin,
        organisationId: organisation.id,
        organisationName: organisation.shortName,
        persona: user.Persona
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: error.message });
  }
});

// First login update
router.post('/first-login', auth, async (req, res) => {
  try {
    const { newUserId, newUsername, newPassword, isAdmin } = req.body;

    if (!req.user.isFirstLogin) {
      return res.status(400).json({ error: 'Not a first login' });
    }

    // Validate admin status for first-time user
    if (!isAdmin) {
      return res.status(400).json({ error: 'First-time user must be an admin' });
    }

    // Check if new userId already exists
    const existingUser = await User.findOne({ where: { userId: newUserId } });
    if (existingUser && existingUser.id !== req.user.id) {
      return res.status(400).json({ error: 'User ID already exists' });
    }

    await req.user.update({
      userId: newUserId,
      username: newUsername,
      password: newPassword,
      isAdmin: isAdmin,
      isFirstLogin: false,
      requiresPasswordChange: false
    });

    const token = jwt.sign(
      { id: req.user.id, userId: newUserId, organisationId: req.user.organisationId },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRE }
    );

    res.json({ 
      message: 'Credentials updated successfully',
      token,
      user: {
        id: req.user.id,
        userId: newUserId,
        username: newUsername,
        isAdmin: isAdmin
      }
    });
  } catch (error) {
    console.error('First login error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Get current user
router.get('/me', auth, async (req, res) => {
  try {
    const user = await User.findByPk(req.user.id, {
      include: [{ model: Persona }],
      attributes: { exclude: ['password'] }
    });
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
