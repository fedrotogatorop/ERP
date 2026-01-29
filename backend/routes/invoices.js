const express = require('express');
const router = express.Router();
const Invoice = require('../models/Invoice');
const { protect, authorize } = require('../middleware/auth');

router.use(protect);

// @desc    Get all invoices
// @route   GET /api/invoices
router.get('/', async (req, res) => {
  try {
    const { page = 1, limit = 10, type, customer, supplier, status, startDate, endDate } = req.query;
    
    const query = {};
    if (type) query.type = type;
    if (customer) query.customer = customer;
    if (supplier) query.supplier = supplier;
    if (status) query.status = status;
    if (startDate && endDate) {
      query.invoiceDate = {
        $gte: new Date(startDate),
        $lte: new Date(endDate)
      };
    }

    const invoices = await Invoice.find(query)
      .populate('customer', 'name companyName')
      .populate('supplier', 'name companyName')
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ createdAt: -1 });

    const total = await Invoice.countDocuments(query);

    res.status(200).json({
      success: true,
      data: invoices,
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

// @desc    Get single invoice
// @route   GET /api/invoices/:id
router.get('/:id', async (req, res) => {
  try {
    const invoice = await Invoice.findById(req.params.id)
      .populate('customer')
      .populate('supplier')
      .populate('salesOrder')
      .populate('purchaseOrder');
    if (!invoice) {
      return res.status(404).json({ success: false, message: 'Invoice not found' });
    }
    res.status(200).json({ success: true, data: invoice });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// @desc    Create invoice
// @route   POST /api/invoices
router.post('/', authorize('admin', 'accountant', 'sales'), async (req, res) => {
  try {
    // Generate invoice number
    const count = await Invoice.countDocuments();
    const date = new Date();
    req.body.invoiceNumber = `INV${date.getFullYear()}${String(date.getMonth() + 1).padStart(2, '0')}${String(count + 1).padStart(5, '0')}`;
    req.body.createdBy = req.user._id;
    
    // Set default due date if not provided
    if (!req.body.dueDate) {
      const dueDate = new Date();
      dueDate.setDate(dueDate.getDate() + 30);
      req.body.dueDate = dueDate;
    }
    
    const invoice = await Invoice.create(req.body);
    res.status(201).json({ success: true, data: invoice });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// @desc    Record payment
// @route   POST /api/invoices/:id/payment
router.post('/:id/payment', authorize('admin', 'accountant'), async (req, res) => {
  try {
    const { amount, paymentMethod, reference, notes } = req.body;
    const invoice = await Invoice.findById(req.params.id);
    
    if (!invoice) {
      return res.status(404).json({ success: false, message: 'Invoice not found' });
    }

    invoice.payments.push({
      amount,
      paymentDate: new Date(),
      paymentMethod,
      reference,
      notes
    });

    invoice.paidAmount += amount;
    await invoice.save();
    
    res.status(200).json({ success: true, data: invoice });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// @desc    Update invoice
// @route   PUT /api/invoices/:id
router.put('/:id', authorize('admin', 'accountant'), async (req, res) => {
  try {
    const invoice = await Invoice.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!invoice) {
      return res.status(404).json({ success: false, message: 'Invoice not found' });
    }
    res.status(200).json({ success: true, data: invoice });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// @desc    Delete invoice
// @route   DELETE /api/invoices/:id
router.delete('/:id', authorize('admin'), async (req, res) => {
  try {
    const invoice = await Invoice.findByIdAndDelete(req.params.id);
    if (!invoice) {
      return res.status(404).json({ success: false, message: 'Invoice not found' });
    }
    res.status(200).json({ success: true, data: {} });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
