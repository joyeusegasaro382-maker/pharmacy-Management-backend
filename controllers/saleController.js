const Sale = require('../models/Sale');
const Medicine = require('../models/Medicine');
const Notification = require('../models/Notification');
const User = require('../models/User');

// @desc    Create new sale
// @route   POST /api/sales
// @access  Private (User & Pharmacist)
const createSale = async (req, res) => {
  try {
    const { items, totalAmount, amountPaid, change, paymentMethod, customerName, customerPhone } = req.body;
    
    // Validate stock before processing
    for (const item of items) {
      const medicine = await Medicine.findById(item.medicineId);
      if (!medicine || medicine.currentStock < item.quantity) {
        return res.status(400).json({
          success: false,
          message: `Insufficient stock for ${medicine?.name || 'medicine'}`
        });
      }
    }
    
    // Process sale items
    const saleItems = [];
    for (const item of items) {
      const medicine = await Medicine.findById(item.medicineId);
      
      // Update stock
      medicine.currentStock -= item.quantity;
      await medicine.save();
      
      saleItems.push({
        medicine: item.medicineId,
        medicineName: medicine.name,
        quantity: item.quantity,
        unitPrice: medicine.unitPrice,
        subtotal: medicine.unitPrice * item.quantity
      });
    }
    
    // Create sale
    const sale = await Sale.create({
      items: saleItems,
      totalAmount,
      amountPaid,
      change: change || 0,
      paymentMethod: paymentMethod || 'cash',
      soldBy: req.user.id,
      customerName: customerName || 'Walk-in Customer',
      customerPhone: customerPhone || ''
    });
    
    // Create notification for pharmacists
    const pharmacists = await User.find({ role: 'pharmacist' });
    for (const pharmacist of pharmacists) {
      await Notification.create({
        title: '🛒 New Sale!',
        message: `New sale of ${totalAmount.toLocaleString()} FRW by ${req.user.name}`,
        type: 'sale',
        saleId: sale._id,
        userId: pharmacist._id
      });
    }
    
    res.status(201).json({
      success: true,
      data: sale,
      message: 'Sale completed successfully'
    });
  } catch (error) {
    console.error('Sale error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get all sales (Pharmacist only)
// @route   GET /api/sales
// @access  Private/Pharmacist
const getSales = async (req, res) => {
  try {
    const sales = await Sale.find()
      .populate('soldBy', 'name email')
      .sort({ createdAt: -1 });
    res.json({ success: true, data: sales });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get sale by ID
// @route   GET /api/sales/:id
// @access  Private
const getSaleById = async (req, res) => {
  try {
    const sale = await Sale.findById(req.params.id)
      .populate('soldBy', 'name email')
      .populate('items.medicine', 'name imageUrl');
    
    if (!sale) {
      return res.status(404).json({ success: false, message: 'Sale not found' });
    }
    
    res.json({ success: true, data: sale });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get user's sales history
// @route   GET /api/sales/my-sales
// @access  Private
const getMySales = async (req, res) => {
  try {
    const sales = await Sale.find({ soldBy: req.user.id })
      .sort({ createdAt: -1 });
    res.json({ success: true, data: sales });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get today's sales (Pharmacist only)
// @route   GET /api/sales/today/summary
// @access  Private/Pharmacist
const getTodaySales = async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    const sales = await Sale.find({
      createdAt: { $gte: today, $lt: tomorrow }
    });
    
    const total = sales.reduce((sum, sale) => sum + sale.totalAmount, 0);
    const count = sales.length;
    
    res.json({ success: true, total, count });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { createSale, getSales, getSaleById, getMySales, getTodaySales };