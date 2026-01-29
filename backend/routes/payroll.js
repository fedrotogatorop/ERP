const express = require('express');
const router = express.Router();
const Payroll = require('../models/Payroll');
const Employee = require('../models/Employee');
const { protect, authorize } = require('../middleware/auth');

router.use(protect);
router.use(authorize('admin', 'hr', 'accountant'));

// @desc    Get all payroll records
// @route   GET /api/payroll
router.get('/', async (req, res) => {
  try {
    const { page = 1, limit = 10, employee, month, year, paymentStatus } = req.query;
    
    const query = {};
    if (employee) query.employee = employee;
    if (month) query['period.month'] = parseInt(month);
    if (year) query['period.year'] = parseInt(year);
    if (paymentStatus) query.paymentStatus = paymentStatus;

    const payrolls = await Payroll.find(query)
      .populate('employee', 'firstName lastName employeeId salary')
      .populate('processedBy', 'name')
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ 'period.year': -1, 'period.month': -1 });

    const total = await Payroll.countDocuments(query);

    res.status(200).json({
      success: true,
      data: payrolls,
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

// @desc    Generate payroll for all employees
// @route   POST /api/payroll/generate
router.post('/generate', async (req, res) => {
  try {
    const { month, year } = req.body;
    
    // Check if payroll already exists for this period
    const existing = await Payroll.findOne({
      'period.month': month,
      'period.year': year
    });
    
    if (existing) {
      return res.status(400).json({
        success: false,
        message: 'Payroll already exists for this period'
      });
    }

    // Get all active employees
    const employees = await Employee.find({ status: 'active' });
    
    const payrolls = [];
    for (const emp of employees) {
      const payroll = await Payroll.create({
        employee: emp._id,
        period: { month, year },
        baseSalary: emp.salary,
        processedBy: req.user._id
      });
      payrolls.push(payroll);
    }

    res.status(201).json({
      success: true,
      message: `Generated payroll for ${payrolls.length} employees`,
      data: payrolls
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// @desc    Create single payroll
// @route   POST /api/payroll
router.post('/', async (req, res) => {
  try {
    req.body.processedBy = req.user._id;
    const payroll = await Payroll.create(req.body);
    res.status(201).json({ success: true, data: payroll });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// @desc    Update payroll
// @route   PUT /api/payroll/:id
router.put('/:id', async (req, res) => {
  try {
    const payroll = await Payroll.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!payroll) {
      return res.status(404).json({ success: false, message: 'Payroll record not found' });
    }
    res.status(200).json({ success: true, data: payroll });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// @desc    Process payment
// @route   PUT /api/payroll/:id/pay
router.put('/:id/pay', async (req, res) => {
  try {
    const payroll = await Payroll.findById(req.params.id);
    if (!payroll) {
      return res.status(404).json({ success: false, message: 'Payroll record not found' });
    }

    payroll.paymentStatus = 'paid';
    payroll.paymentDate = new Date();
    payroll.paymentMethod = req.body.paymentMethod || 'bank-transfer';
    
    await payroll.save();
    res.status(200).json({ success: true, data: payroll });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// @desc    Delete payroll
// @route   DELETE /api/payroll/:id
router.delete('/:id', authorize('admin'), async (req, res) => {
  try {
    const payroll = await Payroll.findByIdAndDelete(req.params.id);
    if (!payroll) {
      return res.status(404).json({ success: false, message: 'Payroll record not found' });
    }
    res.status(200).json({ success: true, data: {} });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
