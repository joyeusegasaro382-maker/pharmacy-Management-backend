const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const Medicine = require('../models/Medicine');

// @desc    Get dashboard stats
// @route   GET /api/dashboard/stats
// @access  Private
router.get('/stats', protect, async (req, res) => {
  try {
    // Get total medicines
    const totalMedicines = await Medicine.countDocuments({ isDeleted: false });
    
    // Get low stock items (stock <= 10)
    const lowStock = await Medicine.countDocuments({ 
      isDeleted: false,
      currentStock: { $lte: 10 }
    });
    
    // Get expiring soon (within 30 days)
    const thirtyDaysFromNow = new Date();
    thirtyDaysFromNow.setDate(thirtyDaysFromNow.getDate() + 30);
    
    const expiringSoon = await Medicine.countDocuments({
      isDeleted: false,
      expiryDate: { 
        $lte: thirtyDaysFromNow, 
        $gte: new Date() 
      }
    });
    
    // Get expired medicines
    const expiredMedicines = await Medicine.countDocuments({
      isDeleted: false,
      expiryDate: { $lt: new Date() }
    });
    
    const stats = {
      todaySales: 0, // Will be implemented when sales are added
      todayTransactions: 0,
      lowStock: lowStock || 0,
      expiringSoon: expiringSoon || 0,
      totalMedicines: totalMedicines || 0,
      expiredMedicines: expiredMedicines || 0
    };
    
    res.json(stats);
  } catch (error) {
    console.error('Dashboard stats error:', error);
    res.json({
      todaySales: 0,
      todayTransactions: 0,
      lowStock: 0,
      expiringSoon: 0,
      totalMedicines: 0,
      expiredMedicines: 0
    });
  }
});

module.exports = router;