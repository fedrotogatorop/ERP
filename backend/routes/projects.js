const express = require('express');
const router = express.Router();
const Project = require('../models/Project');
const Task = require('../models/Task');
const { protect, authorize } = require('../middleware/auth');

router.use(protect);

// @desc    Get all projects
// @route   GET /api/projects
router.get('/', async (req, res) => {
  try {
    const { page = 1, limit = 10, status, priority, customer, department } = req.query;
    
    const query = {};
    if (status) query.status = status;
    if (priority) query.priority = priority;
    if (customer) query.customer = customer;
    if (department) query.department = department;

    const projects = await Project.find(query)
      .populate('customer', 'name companyName')
      .populate('manager', 'firstName lastName')
      .populate('department', 'name')
      .populate('team', 'firstName lastName')
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ createdAt: -1 });

    const total = await Project.countDocuments(query);

    res.status(200).json({
      success: true,
      data: projects,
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

// @desc    Get project stats
// @route   GET /api/projects/stats
router.get('/stats', async (req, res) => {
  try {
    const stats = await Project.aggregate([
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 },
          totalBudget: { $sum: '$budget' }
        }
      }
    ]);

    const totalProjects = await Project.countDocuments();
    const overdueTasks = await Task.countDocuments({
      dueDate: { $lt: new Date() },
      status: { $ne: 'completed' }
    });

    res.status(200).json({
      success: true,
      data: {
        byStatus: stats,
        totalProjects,
        overdueTasks
      }
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// @desc    Get single project
// @route   GET /api/projects/:id
router.get('/:id', async (req, res) => {
  try {
    const project = await Project.findById(req.params.id)
      .populate('customer')
      .populate('manager', 'firstName lastName email')
      .populate('department', 'name')
      .populate('team', 'firstName lastName email position');
    
    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }

    // Get project tasks
    const tasks = await Task.find({ project: req.params.id })
      .populate('assignee', 'firstName lastName');

    res.status(200).json({ 
      success: true, 
      data: { ...project.toObject(), tasks } 
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// @desc    Create project
// @route   POST /api/projects
router.post('/', authorize('admin', 'manager'), async (req, res) => {
  try {
    // Generate project ID
    const count = await Project.countDocuments();
    req.body.projectId = `PRJ${String(count + 1).padStart(5, '0')}`;
    req.body.createdBy = req.user._id;
    
    const project = await Project.create(req.body);
    res.status(201).json({ success: true, data: project });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// @desc    Update project
// @route   PUT /api/projects/:id
router.put('/:id', authorize('admin', 'manager'), async (req, res) => {
  try {
    const project = await Project.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }
    res.status(200).json({ success: true, data: project });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// @desc    Delete project
// @route   DELETE /api/projects/:id
router.delete('/:id', authorize('admin'), async (req, res) => {
  try {
    const project = await Project.findByIdAndDelete(req.params.id);
    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }
    // Delete associated tasks
    await Task.deleteMany({ project: req.params.id });
    res.status(200).json({ success: true, data: {} });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
