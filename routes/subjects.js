const express = require('express');
const router = express.Router();
const User = require('../models/User');

// Add Subject
router.post('/:userId/subject', async (req, res) => {
  try {
    const user = await User.findById(req.params.userId);
    user.subjects.push({ name: req.body.name });
    await user.save();
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Add Worksheet
router.post('/:userId/subject/:subjectId/worksheet', async (req, res) => {
  try {
    const user = await User.findById(req.params.userId);
    const subject = user.subjects.id(req.params.subjectId);

    subject.worksheets.push({
      title: req.body.title,
      status: req.body.status || 'pending',
      notes: req.body.notes || ''
    });

    await user.save();
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update Worksheet Status
router.put('/:userId/subject/:subjectId/worksheet/:worksheetId', async (req, res) => {
  try {
    const user = await User.findById(req.params.userId);
    const subject = user.subjects.id(req.params.subjectId);
    const worksheet = subject.worksheets.id(req.params.worksheetId);

    worksheet.status = req.body.status;
    worksheet.notes = req.body.notes || worksheet.notes;

    await user.save();
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
