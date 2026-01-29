const express = require('express');
const router = express.Router();
const InventoryTransaction = require('../models/InventoryTransaction');
const Product = require('../models/Product');
const { protect, authorize } = require('../middleware/auth');

router.use(protect);

// @desc    Get inventory transactions
// @route   GET /api/inventory
router.get('/', async (req, res) => {
  try {
    const { page = 1, limit = 10, product, type, startDate, endDate } = req.query;
    
    const query = {};
    if (product) query.product = product;
    if (type) query.type = type;
    if (startDate && endDate) {
      query.createdAt = {
        $gte: new Date(startDate),
        $lte: new Date(endDate)
      };
    }

    const transactions = await InventoryTransaction.find(query)
      .populate('product', 'name sku')
      .populate('processedBy', 'name')
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ createdAt: -1 });

    const total = await InventoryTransaction.countDocuments(query);

    res.status(200).json({
      success: true,
      data: transactions,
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

// @desc    Create inventory transaction
// @route   POST /api/inventory
router.post('/', authorize('admin', 'warehouse'), async (req, res) => {
  try {
    const { product: productId, type, quantity, notes, reference } = req.body;

    // Get product
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    const previousQuantity = product.quantity;
    let newQuantity;

    if (type === 'in' || type === 'return') {
      newQuantity = previousQuantity + quantity;
    } else if (type === 'out') {
      if (quantity > previousQuantity) {
        return res.status(400).json({
          success: false,
          message: 'Insufficient stock'
        });
      }
      newQuantity = previousQuantity - quantity;
    } else if (type === 'adjustment') {
      newQuantity = quantity; // Direct set for adjustments
    }

    // Update product quantity
    product.quantity = newQuantity;
    await product.save();

    // Create transaction record
    const transaction = await InventoryTransaction.create({
      product: productId,
      type,
      quantity,
      previousQuantity,
      newQuantity,
      reference: reference || 'adjustment',
      notes,
      processedBy: req.user._id
    });

    res.status(201).json({ success: true, data: transaction });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// @desc    Get inventory summary
// @route   GET /api/inventory/summary
router.get('/summary', async (req, res) => {
  try {
    const totalProducts = await Product.countDocuments({ isActive: true });
    const lowStock = await Product.countDocuments({
      $expr: { $lte: ['$quantity', '$reorderPoint'] },
      isActive: true
    });
    const outOfStock = await Product.countDocuments({
      quantity: 0,
      isActive: true
    });
    
    const totalValue = await Product.aggregate([
      { $match: { isActive: true } },
      { $group: { _id: null, total: { $sum: { $multiply: ['$quantity', '$costPrice'] } } } }
    ]);

    res.status(200).json({
      success: true,
      data: {
        totalProducts,
        lowStock,
        outOfStock,
        totalValue: totalValue[0]?.total || 0
      }
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
