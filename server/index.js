const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();
const PORT = 4000;

// Middleware
app.use(cors());
app.use(express.json());

// Health check
app.get('/api/health', (req, res) => {
  res.json({ ok: true, message: 'Server is running' });
});

// ============================================================
// BALL ROUTES
// ============================================================

// POST /api/ball/score - Save a new high score
app.post('/api/ball/score', (req, res) => {
  try {
    const { name, score, timeSeconds } = req.body;

    // Validate
    if (!name || typeof name !== 'string') {
      return res.status(400).json({ error: 'Name is required and must be a string' });
    }
    if (typeof score !== 'number' || score < 0) {
      return res.status(400).json({ error: 'Score must be a non-negative number' });
    }
    if (typeof timeSeconds !== 'number' || timeSeconds < 0) {
      return res.status(400).json({ error: 'Time seconds must be a non-negative number' });
    }

    db.saveBallScore({ name, score, timeSeconds });
    res.json({ ok: true });
  } catch (error) {
    console.error('Error saving ball score:', error);
    res.status(500).json({ error: 'Failed to save score' });
  }
});

// GET /api/ball/scores - Get top high scores
app.get('/api/ball/scores', (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 10;
    const scores = db.getTopBallScores(limit);
    res.json({ scores });
  } catch (error) {
    console.error('Error fetching ball scores:', error);
    res.status(500).json({ error: 'Failed to fetch scores' });
  }
});

// ============================================================
// POKEMARKET ROUTES
// ============================================================

// POST /api/pokemarket/order - Submit a fake order
app.post('/api/pokemarket/order', (req, res) => {
  try {
    const { email, totalUsd, items } = req.body;

    // Validate
    if (!email || typeof email !== 'string') {
      return res.status(400).json({ error: 'Email is required and must be a string' });
    }
    if (typeof totalUsd !== 'number' || totalUsd < 0) {
      return res.status(400).json({ error: 'Total USD must be a non-negative number' });
    }
    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ error: 'Items must be a non-empty array' });
    }

    db.savePokeOrder({ email, totalUsd, items });
    res.json({ ok: true });
  } catch (error) {
    console.error('Error saving poke order:', error);
    res.status(500).json({ error: 'Failed to save order' });
  }
});

// GET /api/pokemarket/orders - Get recent orders
app.get('/api/pokemarket/orders', (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 10;
    const orders = db.getRecentPokeOrders(limit);
    res.json({ orders });
  } catch (error) {
    console.error('Error fetching poke orders:', error);
    res.status(500).json({ error: 'Failed to fetch orders' });
  }
});

// ============================================================
// FAKE WATCHLIST ROUTES
// ============================================================

// GET /api/fake/watchlist - Get user's watchlist
app.get('/api/fake/watchlist', (req, res) => {
  try {
    const { clientId } = req.query;

    if (!clientId || typeof clientId !== 'string') {
      return res.status(400).json({ error: 'Client ID is required' });
    }

    const symbols = db.getWatchlist({ clientId });
    res.json({ symbols });
  } catch (error) {
    console.error('Error fetching watchlist:', error);
    res.status(500).json({ error: 'Failed to fetch watchlist' });
  }
});

// POST /api/fake/watchlist - Add stock to watchlist
app.post('/api/fake/watchlist', (req, res) => {
  try {
    const { clientId, symbol } = req.body;

    if (!clientId || typeof clientId !== 'string') {
      return res.status(400).json({ error: 'Client ID is required' });
    }
    if (!symbol || typeof symbol !== 'string') {
      return res.status(400).json({ error: 'Symbol is required' });
    }

    db.addWatchlistItem({ clientId, symbol });
    const symbols = db.getWatchlist({ clientId });
    res.json({ ok: true, symbols });
  } catch (error) {
    console.error('Error adding to watchlist:', error);
    res.status(500).json({ error: 'Failed to add to watchlist' });
  }
});

// DELETE /api/fake/watchlist - Remove stock from watchlist
app.delete('/api/fake/watchlist', (req, res) => {
  try {
    const { clientId, symbol } = req.body;

    if (!clientId || typeof clientId !== 'string') {
      return res.status(400).json({ error: 'Client ID is required' });
    }
    if (!symbol || typeof symbol !== 'string') {
      return res.status(400).json({ error: 'Symbol is required' });
    }

    db.removeWatchlistItem({ clientId, symbol });
    const symbols = db.getWatchlist({ clientId });
    res.json({ ok: true, symbols });
  } catch (error) {
    console.error('Error removing from watchlist:', error);
    res.status(500).json({ error: 'Failed to remove from watchlist' });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
