const express = require('express');
const router = express.Router();
const Task = require('../models/Task');
const Project = require('../models/Project');
const { protect, authorize } = require('../middleware/auth');

router.use(protect);

// @desc    Get all tasks
// @route   GET /api/tasks
router.get('/', async (req, res) => {
  try {
    const { page = 1, limit = 10, project, status, priority, assignee } = req.query;
    
    const query = {};
    if (project) query.project = project;
    if (status) query.status = status;
    if (priority) query.priority = priority;
    if (assignee) query.assignee = assignee;

    const tasks = await Task.find(query)
      .populate('project', 'name projectId')
      .populate('assignee', 'firstName lastName')
      .populate('reporter', 'name')
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ createdAt: -1 });

    const total = await Task.countDocuments(query);

    res.status(200).json({
      success: true,
      data: tasks,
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

// @desc    Get my tasks
// @route   GET /api/tasks/my-tasks
router.get('/my-tasks', async (req, res) => {
  try {
    // This would need employee ID linked to user
    const tasks = await Task.find({})
      .populate('project', 'name projectId')
      .sort({ dueDate: 1 });

    res.status(200).json({ success: true, data: tasks });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// @desc    Get single task
// @route   GET /api/tasks/:id
router.get('/:id', async (req, res) => {
  try {
    const task = await Task.findById(req.params.id)
      .populate('project', 'name projectId')
      .populate('assignee', 'firstName lastName email')
      .populate('reporter', 'name email')
      .populate('comments.user', 'name avatar')
      .populate('dependencies', 'title status');
    
    if (!task) {
      return res.status(404).json({ success: false, message: 'Task not found' });
    }
    res.status(200).json({ success: true, data: task });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// @desc    Create task
// @route   POST /api/tasks
router.post('/', async (req, res) => {
  try {
    // Generate task ID
    const count = await Task.countDocuments();
    req.body.taskId = `TASK${String(count + 1).padStart(5, '0')}`;
    req.body.reporter = req.user._id;
    
    const task = await Task.create(req.body);
    res.status(201).json({ success: true, data: task });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// @desc    Update task
// @route   PUT /api/tasks/:id
router.put('/:id', async (req, res) => {
  try {
    // If completing task, set completedAt
    if (req.body.status === 'completed') {
      req.body.completedAt = new Date();
      req.body.progress = 100;
    }

    const task = await Task.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!task) {
      return res.status(404).json({ success: false, message: 'Task not found' });
    }

    // Update project progress
    if (task.project) {
      const projectTasks = await Task.find({ project: task.project });
      const totalProgress = projectTasks.reduce((sum, t) => sum + t.progress, 0);
      const avgProgress = Math.round(totalProgress / projectTasks.length);
      
      await Project.findByIdAndUpdate(task.project, { progress: avgProgress });
    }

    res.status(200).json({ success: true, data: task });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// @desc    Add comment to task
// @route   POST /api/tasks/:id/comments
router.post('/:id/comments', async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) {
      return res.status(404).json({ success: false, message: 'Task not found' });
    }

    task.comments.push({
      user: req.user._id,
      text: req.body.text
    });

    await task.save();
    res.status(200).json({ success: true, data: task });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// @desc    Delete task
// @route   DELETE /api/tasks/:id
router.delete('/:id', authorize('admin', 'manager'), async (req, res) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) {
      return res.status(404).json({ success: false, message: 'Task not found' });
    }
    res.status(200).json({ success: true, data: {} });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
