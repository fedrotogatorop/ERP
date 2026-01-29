const mongoose = require('mongoose');

const salesOrderSchema = new mongoose.Schema({
  orderNumber: {
    type: String,
    required: true,
    unique: true
  },
  customer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Customer',
    required: true
  },
  orderDate: {
    type: Date,
    default: Date.now
  },
  expectedDeliveryDate: Date,
  items: [{
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product',
      required: true
    },
    quantity: {
      type: Number,
      required: true,
      min: 1
    },
    unitPrice: {
      type: Number,
      required: true
    },
    discount: {
      type: Number,
      default: 0
    },
    tax: {
      type: Number,
      default: 0
    },
    total: Number
  }],
  subtotal: {
    type: Number,
    default: 0
  },
  taxAmount: {
    type: Number,
    default: 0
  },
  discountAmount: {
    type: Number,
    default: 0
  },
  shippingCost: {
    type: Number,
    default: 0
  },
  totalAmount: {
    type: Number,
    default: 0
  },
  status: {
    type: String,
    enum: ['draft', 'pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled'],
    default: 'draft'
  },
  paymentStatus: {
    type: String,
    enum: ['unpaid', 'partial', 'paid', 'refunded'],
    default: 'unpaid'
  },
  paymentMethod: String,
  shippingAddress: {
    street: String,
    city: String,
    state: String,
    zipCode: String,
    country: String
  },
  notes: String,
  salesPerson: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }
}, {
  timestamps: true
});

// Calculate totals
salesOrderSchema.pre('save', function(next) {
  let subtotal = 0;
  let taxAmount = 0;
  let discountAmount = 0;

  this.items.forEach(item => {
    item.total = item.quantity * item.unitPrice;
    const itemDiscount = (item.total * item.discount) / 100;
    const itemTax = ((item.total - itemDiscount) * item.tax) / 100;
    item.total = item.total - itemDiscount + itemTax;
    
    subtotal += item.quantity * item.unitPrice;
    discountAmount += itemDiscount;
    taxAmount += itemTax;
  });

  this.subtotal = subtotal;
  this.taxAmount = taxAmount;
  this.discountAmount = discountAmount;
  this.totalAmount = subtotal - discountAmount + taxAmount + this.shippingCost;
  next();
});

module.exports = mongoose.model('SalesOrder', salesOrderSchema);
