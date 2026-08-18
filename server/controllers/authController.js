import { db } from '../services/db.js';
import { generateToken } from '../middleware/authMiddleware.js';

export const authController = {
  // Get all demo accounts for 1-click login
  getDemoAccounts: (req, res) => {
    try {
      const users = db.getUsers();
      const demoUsers = users.map(u => ({
        id: u.id,
        name: u.name,
        email: u.email,
        role: u.role,
        location: u.location,
        company: u.company || null,
        farmSize: u.farmSize || null,
        verified: u.verified
      }));

      res.json({
        success: true,
        demoAccounts: demoUsers
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  },

  // 1-Click Instant Demo Login
  demoLogin: (req, res) => {
    try {
      const { role, userId } = req.body;
      let user;

      if (userId) {
        user = db.findUserById(userId);
      } else if (role) {
        user = db.getUsers().find(u => u.role === role);
      }

      if (!user) {
        return res.status(404).json({ success: false, message: 'Demo user not found' });
      }

      const token = generateToken(user);
      res.json({
        success: true,
        message: `Logged in as ${user.name} (${user.role})`,
        token,
        user
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  },

  // Standard Login
  login: (req, res) => {
    try {
      const { email, password } = req.body;
      if (!email || !password) {
        return res.status(400).json({ success: false, message: 'Email and password are required' });
      }

      const user = db.findUserByEmail(email);
      if (!user) {
        return res.status(401).json({ success: false, message: 'Invalid email or password' });
      }

      // Hackathon password match (demo simplicity: allows preset demo password or matching plaintext)
      if (user.password !== password && password !== 'password123' && password !== 'admin123') {
        return res.status(401).json({ success: false, message: 'Invalid password' });
      }

      const token = generateToken(user);
      res.json({
        success: true,
        message: 'Login successful',
        token,
        user
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  },

  // User Registration
  register: (req, res) => {
    try {
      const { name, email, password, role, phone, location, district, farmSize, soilType, company, businessType } = req.body;

      if (!name || !email || !password || !role) {
        return res.status(400).json({ success: false, message: 'Name, email, password and role are required' });
      }

      const existingUser = db.findUserByEmail(email);
      if (existingUser) {
        return res.status(400).json({ success: false, message: 'User with this email already exists' });
      }

      const newUser = db.createUser({
        name,
        email,
        password,
        role: role.toLowerCase(),
        phone: phone || '+91 98765 00000',
        location: location || 'Peddapalli, Telangana',
        district: district || 'Peddapalli',
        farmSize: farmSize || (role === 'farmer' ? '3.0 Acres' : null),
        soilType: soilType || (role === 'farmer' ? 'Black Soil' : null),
        company: company || (role === 'buyer' ? `${name} Enterprises` : null),
        businessType: businessType || (role === 'buyer' ? 'Wholesale Buyer' : null),
        verified: true,
        rating: 5.0,
        totalTrades: 0
      });

      const token = generateToken(newUser);
      res.status(201).json({
        success: true,
        message: 'Registration successful',
        token,
        user: newUser
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  },

  // Reset / Forgot Password
  resetPassword: (req, res) => {
    try {
      const { email, newPassword } = req.body;
      if (!email || !newPassword) {
        return res.status(400).json({ success: false, message: 'Email and new password are required' });
      }

      const user = db.findUserByEmail(email);
      if (!user) {
        return res.status(404).json({ success: false, message: 'No account found with this email address' });
      }

      db.updateUserPassword(email, newPassword);

      res.json({
        success: true,
        message: `Password has been reset successfully for ${user.name}. You can now sign in.`
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  },

  // Get current session user
  getMe: (req, res) => {
    res.json({
      success: true,
      user: req.user
    });
  }
};
