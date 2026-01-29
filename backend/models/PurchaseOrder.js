const mongoose = require('mongoose');

const purchaseOrderSchema = new mongoose.Schema({
  poNumber: {
    type: String,
    required: true,
    unique: true
  },
  supplier: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Supplier',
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
    unitCost: {
      type: Number,
      required: true
    },
    receivedQuantity: {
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
    enum: ['draft', 'pending', 'approved', 'ordered', 'partial', 'received', 'cancelled'],
    default: 'draft'
  },
  paymentStatus: {
    type: String,
    enum: ['unpaid', 'partial', 'paid'],
    default: 'unpaid'
  },
  deliveryAddress: {
    street: String,
    city: String,
    state: String,
    zipCode: String,
    country: String
  },
  notes: String,
  approvedBy: {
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
purchaseOrderSchema.pre('save', function(next) {
  let subtotal = 0;
  let taxAmount = 0;

  this.items.forEach(item => {
    item.total = item.quantity * item.unitCost;
    const itemTax = (item.total * item.tax) / 100;
    item.total = item.total + itemTax;
    
    subtotal += item.quantity * item.unitCost;
    taxAmount += itemTax;
  });

  this.subtotal = subtotal;
  this.taxAmount = taxAmount;
  this.totalAmount = subtotal + taxAmount + this.shippingCost;
  next();
});

module.exports = mongoose.model('PurchaseOrder', purchaseOrderSchema);
