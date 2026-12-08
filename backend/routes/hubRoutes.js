const express = require('express');
const Hub = require('../models/Hub');
const authGuard = require('../middleware/authGuard');
const authorize = require('../middleware/authorize');

const router = express.Router();

// GET /api/v1/hubs (public)
router.get('/', async (req, res, next) => {
  try {
    const hubs = await Hub.find();
    res.status(200).json({
      success: true,
      hubs,
    });
  } catch (err) {
    next(err);
  }
});

// PATCH /api/v1/hubs/:id (agent only)
router.patch('/:id', authGuard, authorize('agent'), async (req, res, next) => {
  try {
    const hub = await Hub.findById(req.params.id);
    if (!hub) {
      return res.status(404).json({
        success: false,
        message: 'Hub not found',
      });
    }

    hub.isOperational = !hub.isOperational;
    await hub.save();

    res.status(200).json({
      success: true,
      hub,
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
