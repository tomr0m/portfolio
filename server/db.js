const Database = require('better-sqlite3');
const path = require('path');

const db = new Database(path.join(__dirname, 'data.sqlite'));

// Create tables if they don't exist
db.exec(`
  CREATE TABLE IF NOT EXISTS ball_scores (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    score INTEGER NOT NULL,
    time_seconds INTEGER NOT NULL,
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS poke_orders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT NOT NULL,
    total_usd REAL NOT NULL,
    items_json TEXT NOT NULL,
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS fake_watchlists (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    client_id TEXT NOT NULL,
    symbol TEXT NOT NULL,
    created_at TEXT NOT NULL,
    UNIQUE(client_id, symbol)
  );
`);

// BALL SCORES HELPERS
const saveBallScore = ({ name, score, timeSeconds }) => {
  const stmt = db.prepare(`
    INSERT INTO ball_scores (name, score, time_seconds, created_at)
    VALUES (?, ?, ?, ?)
  `);

  const createdAt = new Date().toISOString();
  return stmt.run(name, score, timeSeconds, createdAt);
};

const getTopBallScores = (limit = 10) => {
  const stmt = db.prepare(`
    SELECT id, name, score, time_seconds as timeSeconds, created_at as createdAt
    FROM ball_scores
    ORDER BY score DESC, created_at DESC
    LIMIT ?
  `);

  return stmt.all(limit);
};

// POKE ORDERS HELPERS
const savePokeOrder = ({ email, totalUsd, items }) => {
  const stmt = db.prepare(`
    INSERT INTO poke_orders (email, total_usd, items_json, created_at)
    VALUES (?, ?, ?, ?)
  `);

  const createdAt = new Date().toISOString();
  const itemsJson = JSON.stringify(items);
  return stmt.run(email, totalUsd, itemsJson, createdAt);
};

const getRecentPokeOrders = (limit = 10) => {
  const stmt = db.prepare(`
    SELECT id, email, total_usd as totalUsd, items_json as itemsJson, created_at as createdAt
    FROM poke_orders
    ORDER BY created_at DESC
    LIMIT ?
  `);

  const rows = stmt.all(limit);
  return rows.map(row => ({
    id: row.id,
    email: row.email,
    totalUsd: row.totalUsd,
    items: JSON.parse(row.itemsJson),
    createdAt: row.createdAt
  }));
};

// FAKE WATCHLIST HELPERS
const addWatchlistItem = ({ clientId, symbol }) => {
  const stmt = db.prepare(`
    INSERT OR IGNORE INTO fake_watchlists (client_id, symbol, created_at)
    VALUES (?, ?, ?)
  `);

  const createdAt = new Date().toISOString();
  return stmt.run(clientId, symbol, createdAt);
};

const removeWatchlistItem = ({ clientId, symbol }) => {
  const stmt = db.prepare(`
    DELETE FROM fake_watchlists
    WHERE client_id = ? AND symbol = ?
  `);

  return stmt.run(clientId, symbol);
};

const getWatchlist = ({ clientId }) => {
  const stmt = db.prepare(`
    SELECT symbol
    FROM fake_watchlists
    WHERE client_id = ?
    ORDER BY created_at DESC
  `);

  return stmt.all(clientId).map(row => row.symbol);
};

module.exports = {
  saveBallScore,
  getTopBallScores,
  savePokeOrder,
  getRecentPokeOrders,
  addWatchlistItem,
  removeWatchlistItem,
  getWatchlist
};
