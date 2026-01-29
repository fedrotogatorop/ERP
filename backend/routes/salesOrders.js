const express = require('express');
const router = express.Router();
const SalesOrder = require('../models/SalesOrder');
const Product = require('../models/Product');
const { protect, authorize } = require('../middleware/auth');

router.use(protect);

// @desc    Get all sales orders
// @route   GET /api/sales-orders
router.get('/', async (req, res) => {
  try {
    const { page = 1, limit = 10, customer, status, paymentStatus, startDate, endDate } = req.query;
    
    const query = {};
    if (customer) query.customer = customer;
    if (status) query.status = status;
    if (paymentStatus) query.paymentStatus = paymentStatus;
    if (startDate && endDate) {
      query.orderDate = {
        $gte: new Date(startDate),
        $lte: new Date(endDate)
      };
    }

    const orders = await SalesOrder.find(query)
      .populate('customer', 'name companyName customerId')
      .populate('salesPerson', 'name')
      .populate('items.product', 'name sku')
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ createdAt: -1 });

    const total = await SalesOrder.countDocuments(query);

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

// @desc    Get single sales order
// @route   GET /api/sales-orders/:id
router.get('/:id', async (req, res) => {
  try {
    const order = await SalesOrder.findById(req.params.id)
      .populate('customer')
      .populate('salesPerson', 'name')
      .populate('items.product');
    if (!order) {
      return res.status(404).json({ success: false, message: 'Sales order not found' });
    }
    res.status(200).json({ success: true, data: order });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// @desc    Create sales order
// @route   POST /api/sales-orders
router.post('/', authorize('admin', 'sales'), async (req, res) => {
  try {
    // Generate order number
    const count = await SalesOrder.countDocuments();
    const date = new Date();
    req.body.orderNumber = `SO${date.getFullYear()}${String(date.getMonth() + 1).padStart(2, '0')}${String(count + 1).padStart(5, '0')}`;
    req.body.createdBy = req.user._id;
    
    const order = await SalesOrder.create(req.body);
    res.status(201).json({ success: true, data: order });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// @desc    Update sales order
// @route   PUT /api/sales-orders/:id
router.put('/:id', authorize('admin', 'sales'), async (req, res) => {
  try {
    const order = await SalesOrder.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!order) {
      return res.status(404).json({ success: false, message: 'Sales order not found' });
    }
    res.status(200).json({ success: true, data: order });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// @desc    Update order status
// @route   PUT /api/sales-orders/:id/status
router.put('/:id/status', authorize('admin', 'sales', 'warehouse'), async (req, res) => {
  try {
    const { status } = req.body;
    const order = await SalesOrder.findById(req.params.id);
    
    if (!order) {
      return res.status(404).json({ success: false, message: 'Sales order not found' });
    }

    // If shipping, reduce inventory
    if (status === 'shipped' && order.status !== 'shipped') {
      for (const item of order.items) {
        await Product.findByIdAndUpdate(item.product, {
          $inc: { quantity: -item.quantity }
        });
      }
    }

    order.status = status;
    await order.save();
    
    res.status(200).json({ success: true, data: order });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// @desc    Delete sales order
// @route   DELETE /api/sales-orders/:id
router.delete('/:id', authorize('admin'), async (req, res) => {
  try {
    const order = await SalesOrder.findByIdAndDelete(req.params.id);
    if (!order) {
      return res.status(404).json({ success: false, message: 'Sales order not found' });
    }
    res.status(200).json({ success: true, data: {} });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
