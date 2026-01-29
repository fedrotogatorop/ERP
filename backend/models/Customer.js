const mongoose = require('mongoose');

const customerSchema = new mongoose.Schema({
  customerId: {
    type: String,
    required: true,
    unique: true
  },
  type: {
    type: String,
    enum: ['individual', 'company'],
    default: 'individual'
  },
  name: {
    type: String,
    required: true,
    trim: true
  },
  companyName: String,
  email: {
    type: String,
    lowercase: true
  },
  phone: String,
  mobile: String,
  website: String,
  taxId: String,
  address: {
    billing: {
      street: String,
      city: String,
      state: String,
      zipCode: String,
      country: String
    },
    shipping: {
      street: String,
      city: String,
      state: String,
      zipCode: String,
      country: String
    }
  },
  creditLimit: {
    type: Number,
    default: 0
  },
  balance: {
    type: Number,
    default: 0
  },
  paymentTerms: {
    type: String,
    enum: ['net-7', 'net-15', 'net-30', 'net-60', 'due-on-receipt'],
    default: 'net-30'
  },
  assignedSales: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  notes: String,
  tags: [String],
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Customer', customerSchema);
