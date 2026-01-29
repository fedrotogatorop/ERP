const express = require('express');
const router = express.Router();
const SalesOrder = require('../models/SalesOrder');
const PurchaseOrder = require('../models/PurchaseOrder');
const Invoice = require('../models/Invoice');
const Expense = require('../models/Expense');
const Employee = require('../models/Employee');
const Attendance = require('../models/Attendance');
const { protect, authorize } = require('../middleware/auth');

router.use(protect);

// @desc    Get sales report
// @route   GET /api/reports/sales
router.get('/sales', authorize('admin', 'manager', 'accountant', 'sales'), async (req, res) => {
  try {
    const { startDate, endDate, groupBy = 'day' } = req.query;
    
    const match = {};
    if (startDate && endDate) {
      match.orderDate = {
        $gte: new Date(startDate),
        $lte: new Date(endDate)
      };
    }

    let dateFormat;
    switch (groupBy) {
      case 'month':
        dateFormat = { $dateToString: { format: '%Y-%m', date: '$orderDate' } };
        break;
      case 'year':
        dateFormat = { $dateToString: { format: '%Y', date: '$orderDate' } };
        break;
      default:
        dateFormat = { $dateToString: { format: '%Y-%m-%d', date: '$orderDate' } };
    }

    const report = await SalesOrder.aggregate([
      { $match: match },
      {
        $group: {
          _id: dateFormat,
          totalAmount: { $sum: '$totalAmount' },
          orderCount: { $sum: 1 },
          avgOrderValue: { $avg: '$totalAmount' }
        }
      },
      { $sort: { _id: 1 } }
    ]);

    const summary = await SalesOrder.aggregate([
      { $match: match },
      {
        $group: {
          _id: null,
          totalRevenue: { $sum: '$totalAmount' },
          totalOrders: { $sum: 1 },
          avgOrderValue: { $avg: '$totalAmount' }
        }
      }
    ]);

    res.status(200).json({
      success: true,
      data: report,
      summary: summary[0] || { totalRevenue: 0, totalOrders: 0, avgOrderValue: 0 }
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// @desc    Get expense report
// @route   GET /api/reports/expenses
router.get('/expenses', authorize('admin', 'manager', 'accountant'), async (req, res) => {
  try {
    const { startDate, endDate } = req.query;
    
    const match = { status: 'approved' };
    if (startDate && endDate) {
      match.date = {
        $gte: new Date(startDate),
        $lte: new Date(endDate)
      };
    }

    const byCategory = await Expense.aggregate([
      { $match: match },
      {
        $group: {
          _id: '$category',
          total: { $sum: '$amount' },
          count: { $sum: 1 }
        }
      },
      { $sort: { total: -1 } }
    ]);

    const byMonth = await Expense.aggregate([
      { $match: match },
      {
        $group: {
          _id: { $dateToString: { format: '%Y-%m', date: '$date' } },
          total: { $sum: '$amount' }
        }
      },
      { $sort: { _id: 1 } }
    ]);

    res.status(200).json({
      success: true,
      data: { byCategory, byMonth }
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// @desc    Get P&L report
// @route   GET /api/reports/profit-loss
router.get('/profit-loss', authorize('admin', 'accountant'), async (req, res) => {
  try {
    const { startDate, endDate } = req.query;
    
    const dateMatch = {};
    if (startDate && endDate) {
      dateMatch.$gte = new Date(startDate);
      dateMatch.$lte = new Date(endDate);
    }

    // Revenue from sales
    const salesMatch = startDate && endDate ? { orderDate: dateMatch, paymentStatus: 'paid' } : { paymentStatus: 'paid' };
    const revenue = await SalesOrder.aggregate([
      { $match: salesMatch },
      { $group: { _id: null, total: { $sum: '$totalAmount' } } }
    ]);

    // Cost of goods sold (purchases)
    const purchaseMatch = startDate && endDate ? { orderDate: dateMatch, paymentStatus: 'paid' } : { paymentStatus: 'paid' };
    const cogs = await PurchaseOrder.aggregate([
      { $match: purchaseMatch },
      { $group: { _id: null, total: { $sum: '$totalAmount' } } }
    ]);

    // Operating expenses
    const expenseMatch = startDate && endDate ? { date: dateMatch, status: 'approved' } : { status: 'approved' };
    const expenses = await Expense.aggregate([
      { $match: expenseMatch },
      { $group: { _id: null, total: { $sum: '$amount' } } }
    ]);

    const totalRevenue = revenue[0]?.total || 0;
    const totalCogs = cogs[0]?.total || 0;
    const totalExpenses = expenses[0]?.total || 0;
    const grossProfit = totalRevenue - totalCogs;
    const netProfit = grossProfit - totalExpenses;

    res.status(200).json({
      success: true,
      data: {
        revenue: totalRevenue,
        costOfGoodsSold: totalCogs,
        grossProfit,
        operatingExpenses: totalExpenses,
        netProfit,
        profitMargin: totalRevenue > 0 ? ((netProfit / totalRevenue) * 100).toFixed(2) : 0
      }
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// @desc    Get attendance report
// @route   GET /api/reports/attendance
router.get('/attendance', authorize('admin', 'hr', 'manager'), async (req, res) => {
  try {
    const { startDate, endDate, department } = req.query;
    
    const match = {};
    if (startDate && endDate) {
      match.date = {
        $gte: new Date(startDate),
        $lte: new Date(endDate)
      };
    }

    const summary = await Attendance.aggregate([
      { $match: match },
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 }
        }
      }
    ]);

    const byEmployee = await Attendance.aggregate([
      { $match: match },
      {
        $group: {
          _id: '$employee',
          totalDays: { $sum: 1 },
          presentDays: {
            $sum: { $cond: [{ $eq: ['$status', 'present'] }, 1, 0] }
          },
          lateDays: {
            $sum: { $cond: [{ $eq: ['$status', 'late'] }, 1, 0] }
          },
          absentDays: {
            $sum: { $cond: [{ $eq: ['$status', 'absent'] }, 1, 0] }
          },
          totalHours: { $sum: '$workHours' },
          overtime: { $sum: '$overtime' }
        }
      },
      {
        $lookup: {
          from: 'employees',
          localField: '_id',
          foreignField: '_id',
          as: 'employee'
        }
      },
      { $unwind: '$employee' }
    ]);

    res.status(200).json({
      success: true,
      data: { summary, byEmployee }
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
