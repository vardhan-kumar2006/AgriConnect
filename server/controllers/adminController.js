import { db } from '../services/db.js';

export const adminController = {
  // Get all admin analytics and overview metrics
  getMetrics: (req, res) => {
    try {
      const metrics = db.getAdminMetrics();
      res.json({
        success: true,
        metrics
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  },

  // Get all users for admin management
  getAllUsers: (req, res) => {
    try {
      const users = db.getUsers();
      res.json({
        success: true,
        count: users.length,
        users: users.map(u => ({
          id: u.id,
          name: u.name,
          email: u.email,
          role: u.role,
          phone: u.phone,
          location: u.location,
          district: u.district,
          verified: u.verified ?? true,
          company: u.company || null,
          farmSize: u.farmSize || null,
          soilType: u.soilType || null,
          totalTrades: u.totalTrades || u.totalPurchases || 10
        }))
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  },

  // Toggle user verification status
  toggleVerification: (req, res) => {
    try {
      const { id } = req.params;
      const user = db.findUserById(id);
      if (!user) {
        return res.status(404).json({ success: false, message: 'User not found' });
      }

      user.verified = !user.verified;
      res.json({
        success: true,
        message: `User ${user.name} verification status is now: ${user.verified ? 'Verified' : 'Unverified'}`,
        user
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }
};
