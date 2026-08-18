import { db } from '../services/db.js';

export const orderController = {
  // Get all orders with optional filter
  getOrders: (req, res) => {
    try {
      const { farmerId, buyerId, status } = req.query;
      const orders = db.getOrders({ farmerId, buyerId, status });
      res.json({
        success: true,
        count: orders.length,
        orders
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  },

  // Get order by ID
  getOrderById: (req, res) => {
    try {
      const { id } = req.params;
      const order = db.getOrderById(id);
      if (!order) {
        return res.status(404).json({ success: false, message: 'Order not found' });
      }
      res.json({ success: true, order });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  },

  // Create new order request / enquiry from buyer
  createOrder: (req, res) => {
    try {
      const {
        listingId,
        cropName,
        farmerId,
        farmerName,
        farmerPhone,
        quantity,
        unit = 'kg',
        offeredPrice,
        deliveryDate,
        deliveryTime,
        deliveryLocation,
        notes
      } = req.body;

      if (!listingId || !quantity || !offeredPrice) {
        return res.status(400).json({
          success: false,
          message: 'Listing ID, quantity, and offered price are required'
        });
      }

      // Default buyer if demo mode
      const buyer = req.user || db.findUserById('usr-buyer-lakshmi');
      const totalAmount = Number(quantity) * Number(offeredPrice);

      const newOrder = db.createOrder({
        listingId,
        cropName: cropName || 'Produce',
        farmerId: farmerId || 'usr-farmer-ramesh',
        farmerName: farmerName || 'Ramesh Kumar',
        farmerPhone: farmerPhone || '+91 98765 43210',
        buyerId: buyer.id,
        buyerName: buyer.name,
        buyerCompany: buyer.company || buyer.name,
        buyerBusinessType: buyer.businessType || 'Commercial Buyer',
        buyerPhone: buyer.phone || '+91 91234 56780',
        buyerEmail: buyer.email,
        buyerDistrict: buyer.district || 'Peddapalli',
        quantity: Number(quantity),
        unit,
        offeredPrice: Number(offeredPrice),
        totalAmount,
        deliveryDate: deliveryDate || '2026-08-28',
        deliveryTime: deliveryTime || 'Morning (08:00 AM - 12:00 PM)',
        deliveryLocation: deliveryLocation || buyer.location || 'Central Mandi Depot',
        notes: notes || 'Order enquiry submitted via AgriConnect Direct Buyer Portal.',
        status: 'Pending'
      });

      res.status(201).json({
        success: true,
        message: 'Order request submitted to farmer successfully!',
        order: newOrder
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  },

  // Update order status (Accept, Reject, Confirm, Complete)
  updateOrderStatus: (req, res) => {
    try {
      const { id } = req.params;
      const { status, notes } = req.body;

      if (!status) {
        return res.status(400).json({ success: false, message: 'Status is required' });
      }

      const updated = db.updateOrderStatus(id, status, notes);
      if (!updated) {
        return res.status(404).json({ success: false, message: 'Order not found' });
      }

      res.json({
        success: true,
        message: `Order status updated to ${status}`,
        order: updated
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }
};
