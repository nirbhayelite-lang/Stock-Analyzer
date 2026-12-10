# Stock Analyzer

A stock price predictor with live prices, candlestick charts, technical indicators (RSI, moving averages, Bollinger Bands, momentum), and a 5-day ML-powered trend forecast. Supports NSE, BSE, US stocks, and crypto — no API key required.

## Features

- **Live prices** — real-time quotes from Yahoo Finance (no API key)
- **Candlestick charts** — interactive HTML5 canvas chart with hover tooltips
- **Prediction engine** — linear regression, moving averages, RSI, Bollinger Bands, volume, and support/resistance combined into a BUY/SELL/HOLD verdict with confidence %
- **Investment calculator** — enter an amount to see projected shares, future value, and profit/loss
- **Dark theme** — Crunchyroll-style navy/orange UI
- **Search** — find stocks and crypto by symbol or name

## Run locally

```bash
cd D:/stock-analyzer/stock-analyzer
npm start
# or: node server.js
```

Open http://localhost:3008

## Endpoints

| Endpoint | Description |
|----------|-------------|
| `GET /api/search?q=RELIANCE` | Search symbols |
| `GET /api/quote?symbol=TATASTEEL.NS` | Live quote |
| `GET /api/daily?symbol=TATASTEEL.NS` | Daily price history |
| `GET /api/predict?symbol=TATASTEEL.NS` | Prediction + chart data |

## Tech

- Node.js + Express (no npm install needed for runtime deps beyond express/cors)
- Yahoo Finance public endpoints for market data
- Vanilla JS canvas charting
