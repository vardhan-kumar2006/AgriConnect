import { db } from '../services/db.js';

export const cropController = {
  // Get all listings with optional filters
  getListings: (req, res) => {
    try {
      const { farmerId, cropName, district, maxPrice, status } = req.query;
      const listings = db.getListings({ farmerId, cropName, district, maxPrice, status });
      res.json({
        success: true,
        count: listings.length,
        listings
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  },

  // Get listing by ID
  getListingById: (req, res) => {
    try {
      const { id } = req.params;
      const listing = db.getListingById(id);
      if (!listing) {
        return res.status(404).json({ success: false, message: 'Crop listing not found' });
      }

      // attach mandi comparison
      const marketPrice = db.getCropMarketPrice(listing.cropId);
      const farmer = db.findUserById(listing.farmerId);

      res.json({
        success: true,
        listing: {
          ...listing,
          marketPrice: marketPrice || null,
          farmer: farmer ? {
            name: farmer.name,
            phone: farmer.phone,
            verified: farmer.verified,
            location: farmer.location,
            rating: farmer.rating || 4.9
          } : null
        }
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  },

  // Create listing
  createListing: (req, res) => {
    try {
      const {
        cropId,
        cropName,
        category,
        variety,
        quantity,
        unit = 'kg',
        expectedPrice,
        harvestDate,
        location,
        district,
        qualityGrade,
        organic = false,
        description,
        image
      } = req.body;

      if (!cropName || !quantity || !expectedPrice || !harvestDate) {
        return res.status(400).json({
          success: false,
          message: 'Crop name, quantity, price, and harvest date are required'
        });
      }

      // Default farmer if not authenticated in demo mode
      const farmer = req.user || db.findUserById('usr-farmer-ramesh');

      // lookup mandi prices for this crop
      const marketPrice = db.getCropMarketPrice(cropId || 'crop-tomato') || {
        currentAvgPrice: expectedPrice,
        bestObservedPrice: Math.round(expectedPrice * 1.15)
      };

      const defaultImages = {
        'Tomato': 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=600&auto=format&fit=crop&q=80',
        'Maize': 'https://images.unsplash.com/photo-1551754655-cd27e38d2076?w=600&auto=format&fit=crop&q=80',
        'Groundnut': 'https://images.unsplash.com/photo-1567892325624-95499292b3a0?w=600&auto=format&fit=crop&q=80',
        'Cotton': 'https://images.unsplash.com/photo-1594897030560-6927d6d7e2e5?w=600&auto=format&fit=crop&q=80',
        'Paddy (Rice)': 'https://images.unsplash.com/photo-1536304929831-ee1ca9d44906?w=600&auto=format&fit=crop&q=80',
        'Red Chilli': 'https://images.unsplash.com/photo-1588252303782-cb80119abd6d?w=600&auto=format&fit=crop&q=80',
        'Onion': 'https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?w=600&auto=format&fit=crop&q=80',
        'Turmeric': 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=600&auto=format&fit=crop&q=80'
      };

      const newListing = db.createListing({
        farmerId: farmer.id,
        farmerName: farmer.name,
        farmerPhone: farmer.phone || '+91 98765 43210',
        farmerVerified: farmer.verified ?? true,
        cropId: cropId || 'crop-tomato',
        cropName,
        category: category || 'Vegetable',
        variety: variety || 'Standard High Yield',
        quantity: Number(quantity),
        unit,
        expectedPrice: Number(expectedPrice),
        nearbyMandiPrice: marketPrice.currentAvgPrice,
        bestObservedPrice: marketPrice.bestObservedPrice,
        harvestDate,
        location: location || farmer.location || 'Peddapalli, Telangana',
        district: district || farmer.district || 'Peddapalli',
        qualityGrade: qualityGrade || 'Grade A',
        organic: Boolean(organic),
        description: description || `Freshly harvested ${cropName} directly from farm in ${district || 'Peddapalli'}.`,
        image: image || defaultImages[cropName] || defaultImages['Tomato']
      });

      res.status(201).json({
        success: true,
        message: 'Crop listing published successfully to Buyer Marketplace!',
        listing: newListing
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  },

  // Update listing
  updateListing: (req, res) => {
    try {
      const { id } = req.params;
      const updated = db.updateListing(id, req.body);
      if (!updated) {
        return res.status(404).json({ success: false, message: 'Listing not found' });
      }

      res.json({
        success: true,
        message: 'Listing updated successfully',
        listing: updated
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  },

  // Delete listing
  deleteListing: (req, res) => {
    try {
      const { id } = req.params;
      const success = db.deleteListing(id);
      if (!success) {
        return res.status(404).json({ success: false, message: 'Listing not found' });
      }

      res.json({
        success: true,
        message: 'Listing removed successfully'
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }
};
