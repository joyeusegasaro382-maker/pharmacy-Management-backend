const mongoose = require('mongoose');

const stockBatchSchema = new mongoose.Schema({
  medicine: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Medicine',
    required: true
  },
  batchNumber: {
    type: String,
    required: true,
    trim: true
  },
  quantityReceived: {
    type: Number,
    required: true,
    min: 1
  },
  quantityRemaining: {
    type: Number,
    required: true,
    min: 0
  },
  costPrice: {
    type: Number,
    required: true,
    min: 0
  },
  manufactureDate: Date,
  expiryDate: {
    type: Date,
    required: true
  },
  receivedAt: {
    type: Date,
    default: Date.now
  }
});

// Index for FEFO (First Expiry First Out)
stockBatchSchema.index({ expiryDate: 1, receivedAt: 1 });

module.exports = mongoose.model('StockBatch', stockBatchSchema);