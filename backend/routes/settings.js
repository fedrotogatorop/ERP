const express = require('express');
const router = express.Router();
const Settings = require('../models/Settings');
const { protect, authorize } = require('../middleware/auth');

router.use(protect);

// @desc    Get all settings
// @route   GET /api/settings
router.get('/', async (req, res) => {
  try {
    const { category } = req.query;
    const query = category ? { category } : {};
    
    const settings = await Settings.find(query);
    
    // Convert to object format
    const settingsObj = {};
    settings.forEach(s => {
      settingsObj[s.key] = s.value;
    });

    res.status(200).json({
      success: true,
      data: settingsObj
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// @desc    Get single setting
// @route   GET /api/settings/:key
router.get('/:key', async (req, res) => {
  try {
    const setting = await Settings.findOne({ key: req.params.key });
    if (!setting) {
      return res.status(404).json({ success: false, message: 'Setting not found' });
    }
    res.status(200).json({ success: true, data: setting });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// @desc    Update setting
// @route   PUT /api/settings/:key
router.put('/:key', authorize('admin'), async (req, res) => {
  try {
    const setting = await Settings.findOneAndUpdate(
      { key: req.params.key },
      { value: req.body.value },
      { new: true, upsert: true, runValidators: true }
    );
    res.status(200).json({ success: true, data: setting });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// @desc    Bulk update settings
// @route   PUT /api/settings
router.put('/', authorize('admin'), async (req, res) => {
  try {
    const { settings } = req.body;
    
    const updates = Object.entries(settings).map(([key, value]) => ({
      updateOne: {
        filter: { key },
        update: { $set: { value, key } },
        upsert: true
      }
    }));

    await Settings.bulkWrite(updates);
    
    res.status(200).json({
      success: true,
      message: 'Settings updated successfully'
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// @desc    Initialize default settings
// @route   POST /api/settings/init
router.post('/init', authorize('admin'), async (req, res) => {
  try {
    const { defaultSettings } = require('../models/Settings');
    
    const settingsToCreate = [];
    for (const [category, values] of Object.entries(defaultSettings)) {
      for (const [key, value] of Object.entries(values)) {
        const fullKey = `${category}.${key}`;
        const exists = await Settings.findOne({ key: fullKey });
        if (!exists) {
          settingsToCreate.push({
            key: fullKey,
            value,
            category,
            isPublic: category === 'company'
          });
        }
      }
    }

    if (settingsToCreate.length > 0) {
      await Settings.insertMany(settingsToCreate);
    }

    res.status(200).json({
      success: true,
      message: `Initialized ${settingsToCreate.length} settings`
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
