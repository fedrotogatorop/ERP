const mongoose = require('mongoose');

const supplierSchema = new mongoose.Schema({
  supplierId: {
    type: String,
    required: true,
    unique: true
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
  fax: String,
  website: String,
  taxId: String,
  address: {
    street: String,
    city: String,
    state: String,
    zipCode: String,
    country: String
  },
  contactPerson: {
    name: String,
    email: String,
    phone: String,
    position: String
  },
  paymentTerms: {
    type: String,
    enum: ['net-7', 'net-15', 'net-30', 'net-60', 'cod'],
    default: 'net-30'
  },
  bankInfo: {
    bankName: String,
    accountNumber: String,
    routingNumber: String
  },
  rating: {
    type: Number,
    min: 1,
    max: 5,
    default: 3
  },
  categories: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Category'
  }],
  notes: String,
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Supplier', supplierSchema);
