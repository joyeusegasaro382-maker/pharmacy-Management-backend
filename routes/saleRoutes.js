const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const {
  createSale,
  getSales,
  getSaleById,
  getMySales,
  getTodaySales
} = require('../controllers/saleController');

router.post('/', protect, createSale);
router.get('/', protect, authorize('pharmacist'), getSales);
router.get('/my-sales', protect, getMySales);
router.get('/today/summary', protect, authorize('pharmacist'), getTodaySales);
router.get('/:id', protect, getSaleById);

module.exports = router;