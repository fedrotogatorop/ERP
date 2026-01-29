const express = require('express');
const router = express.Router();
const PurchaseOrder = require('../models/PurchaseOrder');
const Product = require('../models/Product');
const { protect, authorize } = require('../middleware/auth');

router.use(protect);

// @desc    Get all purchase orders
// @route   GET /api/purchase-orders
router.get('/', async (req, res) => {
  try {
    const { page = 1, limit = 10, supplier, status, paymentStatus, startDate, endDate } = req.query;
    
    const query = {};
    if (supplier) query.supplier = supplier;
    if (status) query.status = status;
    if (paymentStatus) query.paymentStatus = paymentStatus;
    if (startDate && endDate) {
      query.orderDate = {
        $gte: new Date(startDate),
        $lte: new Date(endDate)
      };
    }

    const orders = await PurchaseOrder.find(query)
      .populate('supplier', 'name companyName supplierId')
      .populate('items.product', 'name sku')
      .populate('approvedBy', 'name')
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ createdAt: -1 });

    const total = await PurchaseOrder.countDocuments(query);

    res.status(200).json({
      success: true,
      data: orders,
      pagination: {
        current: parseInt(page),
        pages: Math.ceil(total / limit),
        total
      }
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// @desc    Get single purchase order
// @route   GET /api/purchase-orders/:id
router.get('/:id', async (req, res) => {
  try {
    const order = await PurchaseOrder.findById(req.params.id)
      .populate('supplier')
      .populate('items.product')
      .populate('approvedBy', 'name');
    if (!order) {
      return res.status(404).json({ success: false, message: 'Purchase order not found' });
    }
    res.status(200).json({ success: true, data: order });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// @desc    Create purchase order
// @route   POST /api/purchase-orders
router.post('/', authorize('admin', 'warehouse'), async (req, res) => {
  try {
    // Generate PO number
    const count = await PurchaseOrder.countDocuments();
    const date = new Date();
    req.body.poNumber = `PO${date.getFullYear()}${String(date.getMonth() + 1).padStart(2, '0')}${String(count + 1).padStart(5, '0')}`;
    req.body.createdBy = req.user._id;
    
    const order = await PurchaseOrder.create(req.body);
    res.status(201).json({ success: true, data: order });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// @desc    Update purchase order
// @route   PUT /api/purchase-orders/:id
router.put('/:id', authorize('admin', 'warehouse'), async (req, res) => {
  try {
    const order = await PurchaseOrder.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!order) {
      return res.status(404).json({ success: false, message: 'Purchase order not found' });
    }
    res.status(200).json({ success: true, data: order });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// @desc    Approve purchase order
// @route   PUT /api/purchase-orders/:id/approve
router.put('/:id/approve', authorize('admin', 'manager'), async (req, res) => {
  try {
    const order = await PurchaseOrder.findById(req.params.id);
    if (!order) {
      return res.status(404).json({ success: false, message: 'Purchase order not found' });
    }

    order.status = 'approved';
    order.approvedBy = req.user._id;
    await order.save();
    
    res.status(200).json({ success: true, data: order });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// @desc    Receive goods
// @route   PUT /api/purchase-orders/:id/receive
router.put('/:id/receive', authorize('admin', 'warehouse'), async (req, res) => {
  try {
    const { items } = req.body; // Array of { product, receivedQuantity }
    const order = await PurchaseOrder.findById(req.params.id);
    
    if (!order) {
      return res.status(404).json({ success: false, message: 'Purchase order not found' });
    }

    // Update received quantities and inventory
    for (const item of items) {
      const orderItem = order.items.find(i => i.product.toString() === item.product);
      if (orderItem) {
        orderItem.receivedQuantity += item.receivedQuantity;
        
        // Update product inventory
        await Product.findByIdAndUpdate(item.product, {
          $inc: { quantity: item.receivedQuantity }
        });
      }
    }

    // Check if all items received
    const allReceived = order.items.every(i => i.receivedQuantity >= i.quantity);
    order.status = allReceived ? 'received' : 'partial';
    
    await order.save();
    res.status(200).json({ success: true, data: order });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// @desc    Delete purchase order
// @route   DELETE /api/purchase-orders/:id
router.delete('/:id', authorize('admin'), async (req, res) => {
  try {
    const order = await PurchaseOrder.findByIdAndDelete(req.params.id);
    if (!order) {
      return res.status(404).json({ success: false, message: 'Purchase order not found' });
    }
    res.status(200).json({ success: true, data: {} });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
