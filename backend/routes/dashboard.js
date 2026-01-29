const express = require('express');
const router = express.Router();
const SalesOrder = require('../models/SalesOrder');
const PurchaseOrder = require('../models/PurchaseOrder');
const Invoice = require('../models/Invoice');
const Employee = require('../models/Employee');
const Customer = require('../models/Customer');
const Product = require('../models/Product');
const Task = require('../models/Task');
const Project = require('../models/Project');
const Expense = require('../models/Expense');
const { protect } = require('../middleware/auth');

router.use(protect);

// @desc    Get dashboard stats
// @route   GET /api/dashboard
router.get('/', async (req, res) => {
  try {
    // Get counts
    const [
      totalEmployees,
      totalCustomers,
      totalProducts,
      totalProjects,
      lowStockProducts
    ] = await Promise.all([
      Employee.countDocuments({ status: 'active' }),
      Customer.countDocuments({ isActive: true }),
      Product.countDocuments({ isActive: true }),
      Project.countDocuments({ status: { $in: ['planning', 'in-progress'] } }),
      Product.countDocuments({
        $expr: { $lte: ['$quantity', '$reorderPoint'] },
        isActive: true
      })
    ]);

    // Sales this month
    const startOfMonth = new Date();
    startOfMonth.setDate(1);
    startOfMonth.setHours(0, 0, 0, 0);

    const salesThisMonth = await SalesOrder.aggregate([
      {
        $match: {
          orderDate: { $gte: startOfMonth },
          status: { $nin: ['cancelled', 'draft'] }
        }
      },
      {
        $group: {
          _id: null,
          total: { $sum: '$totalAmount' },
          count: { $sum: 1 }
        }
      }
    ]);

    // Revenue trend (last 6 months)
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

    const revenueTrend = await SalesOrder.aggregate([
      {
        $match: {
          orderDate: { $gte: sixMonthsAgo },
          status: { $nin: ['cancelled', 'draft'] }
        }
      },
      {
        $group: {
          _id: { $dateToString: { format: '%Y-%m', date: '$orderDate' } },
          revenue: { $sum: '$totalAmount' },
          orders: { $sum: 1 }
        }
      },
      { $sort: { _id: 1 } }
    ]);

    // Pending invoices
    const pendingInvoices = await Invoice.aggregate([
      { $match: { status: { $in: ['sent', 'partial', 'overdue'] } } },
      {
        $group: {
          _id: null,
          total: { $sum: '$balanceDue' },
          count: { $sum: 1 }
        }
      }
    ]);

    // Recent sales orders
    const recentOrders = await SalesOrder.find()
      .populate('customer', 'name companyName')
      .sort({ createdAt: -1 })
      .limit(5);

    // Overdue tasks
    const overdueTasks = await Task.find({
      dueDate: { $lt: new Date() },
      status: { $ne: 'completed' }
    })
      .populate('project', 'name')
      .populate('assignee', 'firstName lastName')
      .limit(5);

    // Expenses this month
    const expensesThisMonth = await Expense.aggregate([
      {
        $match: {
          date: { $gte: startOfMonth },
          status: 'approved'
        }
      },
      {
        $group: {
          _id: null,
          total: { $sum: '$amount' }
        }
      }
    ]);

    res.status(200).json({
      success: true,
      data: {
        counts: {
          employees: totalEmployees,
          customers: totalCustomers,
          products: totalProducts,
          activeProjects: totalProjects,
          lowStock: lowStockProducts
        },
        sales: {
          thisMonth: salesThisMonth[0]?.total || 0,
          orderCount: salesThisMonth[0]?.count || 0
        },
        expenses: {
          thisMonth: expensesThisMonth[0]?.total || 0
        },
        pendingInvoices: {
          amount: pendingInvoices[0]?.total || 0,
          count: pendingInvoices[0]?.count || 0
        },
        revenueTrend,
        recentOrders,
        overdueTasks
      }
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// @desc    Get quick stats for widgets
// @route   GET /api/dashboard/widgets
router.get('/widgets', async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Today's stats
    const [
      ordersToday,
      attendanceToday,
      tasksCompleted
    ] = await Promise.all([
      SalesOrder.countDocuments({ orderDate: { $gte: today } }),
      require('../models/Attendance').countDocuments({ date: { $gte: today }, status: 'present' }),
      Task.countDocuments({ completedAt: { $gte: today } })
    ]);

    res.status(200).json({
      success: true,
      data: {
        ordersToday,
        attendanceToday,
        tasksCompleted
      }
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
