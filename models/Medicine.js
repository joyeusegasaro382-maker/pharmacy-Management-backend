const mongoose = require('mongoose');

const medicineSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please add medicine name'],
    trim: true
  },
  category: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Category',
    required: true
  },
  dosageForm: {
    type: String,
    enum: ['Tablet', 'Capsule', 'Syrup', 'Injection', 'Cream', 'Drops', 'Inhaler'],
    required: true
  },
  unitPrice: {
    type: Number,
    required: true,
    min: 0
  },
  currentStock: {
    type: Number,
    default: 0
  },
  expiryDate: {
    type: Date,
    required: true
  },
  imageUrl: {
    type: String,
    default: null
  },
  requiresPrescription: {
    type: Boolean,
    default: false
  },
  reorderLevel: {
    type: Number,
    default: 50
  },
  genericName: {
    type: String,
    default: ''
  },
  strength: {
    type: String,
    default: 'N/A'
  },
  description: {
    type: String,
    default: ''
  },
  isDeleted: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Medicine', medicineSchema);