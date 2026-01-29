const mongoose = require('mongoose');

const settingsSchema = new mongoose.Schema({
  key: {
    type: String,
    required: true,
    unique: true
  },
  value: mongoose.Schema.Types.Mixed,
  category: {
    type: String,
    enum: ['general', 'company', 'email', 'tax', 'currency', 'invoice', 'hr', 'system'],
    default: 'general'
  },
  description: String,
  isPublic: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Settings', settingsSchema);

// Default settings
const defaultSettings = {
  company: {
    name: 'FedTech Toga',
    email: 'info@fedtechToga.com',
    phone: '+62 812 3456 7890',
    website: 'https://fedrotogatorop.fun/',
    address: {
      street: 'Jl. Technology No. 1',
      city: 'Jakarta',
      state: 'DKI Jakarta',
      zipCode: '12345',
      country: 'Indonesia'
    },
    logo: null,
    taxId: 'XX.XXX.XXX.X-XXX.XXX'
  },
  currency: {
    code: 'IDR',
    symbol: 'Rp',
    position: 'before',
    decimalSeparator: ',',
    thousandSeparator: '.'
  },
  tax: {
    defaultRate: 11,
    name: 'PPN'
  },
  invoice: {
    prefix: 'INV',
    nextNumber: 1,
    dueDays: 30,
    terms: 'Payment is due within 30 days. Thank you for your business.',
    footer: 'Created by FEDRO SAUT WIBISONO TOGATOROP | https://fedrotogatorop.fun/'
  }
};

module.exports.defaultSettings = defaultSettings;
