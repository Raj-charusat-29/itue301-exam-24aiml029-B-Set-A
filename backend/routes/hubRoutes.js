const express = require('express');
const NodeCache = require('node-cache');
const Hub = require('../models/Hub');
const authGuard = require('../middleware/authGuard');
const authorize = require('../middleware/authorize');

const router = express.Router();
const hubCache = new NodeCache({ stdTTL: 60 });
const HUBS_CACHE_KEY = 'hubs:all';

// GET /api/v1/hubs (public, cached 60s)
router.get('/', async (req, res, next) => {
  try {
    const cachedHubs = hubCache.get(HUBS_CACHE_KEY);
    if (cachedHubs) {
      res.set('X-Cache', 'HIT');
      return res.status(200).json({
        success: true,
        hubs: cachedHubs,
      });
    }

    const hubs = await Hub.find().lean();
    hubCache.set(HUBS_CACHE_KEY, hubs, 60);
    res.set('X-Cache', 'MISS');

    res.status(200).json({
      success: true,
      hubs,
    });
  } catch (err) {
    next(err);
  }
});

// PATCH /api/v1/hubs/:id (agent only, invalidates cache)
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
    hubCache.del(HUBS_CACHE_KEY);

    res.status(200).json({
      success: true,
      hub,
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
