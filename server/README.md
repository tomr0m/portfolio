# Server API

Backend server for the portfolio projects.

## Setup

Install dependencies:
```bash
npm install
```

## Running

Development mode (with nodemon):
```bash
npm run dev
```

Production mode:
```bash
npm start
```

Server runs on `http://localhost:4000`

## API Endpoints

### BALL Game

- `POST /api/ball/score` - Submit a high score
- `GET /api/ball/scores?limit=10` - Get top scores

### PokeMarket

- `POST /api/pokemarket/order` - Submit a demo order
- `GET /api/pokemarket/orders?limit=10` - Get recent orders

### FAKE Stock Dashboard

- `GET /api/fake/watchlist?clientId=xxx` - Get user's watchlist
- `POST /api/fake/watchlist` - Add stock to watchlist
- `DELETE /api/fake/watchlist` - Remove stock from watchlist

## Database

SQLite database file: `data.sqlite`

Tables created automatically on first run:
- `ball_scores`
- `poke_orders`
- `fake_watchlists`
