const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const upload = require('../config/upload');
const {
  getMedicines,
  getMedicineById,
  createMedicine,
  updateMedicine,
  deleteMedicine,
  deleteMedicineImage
} = require('../controllers/medicineController');

// Public routes (but require auth)
router.get('/', protect, getMedicines);
router.get('/:id', protect, getMedicineById);

// Admin/Pharmacist routes with image upload
router.post(
  '/', 
  protect, 
  authorize('admin', 'pharmacist'),
  upload.single('image'),
  createMedicine
);

router.put(
  '/:id', 
  protect, 
  authorize('admin', 'pharmacist'),
  upload.single('image'),
  updateMedicine
);

router.delete('/:id', protect, authorize('admin'), deleteMedicine);
router.delete('/:id/image', protect, authorize('admin', 'pharmacist'), deleteMedicineImage);

module.exports = router;