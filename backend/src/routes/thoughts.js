const express = require('express');
const router = express.Router();
const Thought = require('../models/Thought');
const { authenticateToken } = require('../middleware/auth');

// Get all thoughts for the authenticated user
router.get('/', authenticateToken, async (req, res) => {
  try {
    const thoughts = await Thought.findByUserId(req.userId);
    res.json({ thoughts });
  } catch (error) {
    console.error('Get thoughts error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Get a single thought by ID
router.get('/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    const thought = await Thought.findById(id, req.userId);

    if (!thought) {
      return res.status(404).json({ message: 'Thought not found' });
    }

    res.json({ thought });
  } catch (error) {
    console.error('Get thought error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Create a new thought
router.post('/', authenticateToken, async (req, res) => {
  try {
    const { text } = req.body;

    if (!text || !text.trim()) {
      return res.status(400).json({ message: 'Thought text is required' });
    }

    const thought = await Thought.create(req.userId, text.trim());
    res.status(201).json({
      message: 'Thought created successfully',
      thought,
    });
  } catch (error) {
    console.error('Create thought error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Update a thought
router.put('/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    const { text } = req.body;

    if (!text || !text.trim()) {
      return res.status(400).json({ message: 'Thought text is required' });
    }

    const thought = await Thought.update(id, req.userId, text.trim());

    if (!thought) {
      return res.status(404).json({ message: 'Thought not found' });
    }

    res.json({
      message: 'Thought updated successfully',
      thought,
    });
  } catch (error) {
    console.error('Update thought error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Delete a thought
router.delete('/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    const thought = await Thought.delete(id, req.userId);

    if (!thought) {
      return res.status(404).json({ message: 'Thought not found' });
    }

    res.json({
      message: 'Thought deleted successfully',
      thought,
    });
  } catch (error) {
    console.error('Delete thought error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

module.exports = router;
