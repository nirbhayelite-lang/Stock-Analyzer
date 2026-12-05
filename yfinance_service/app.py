from flask import Flask, request, jsonify
import yfinance as yf
import pandas as pd
from datetime import datetime, timedelta

app = Flask(__name__)

@app.route('/health')
def health():
    return jsonify({"status": "ok"})

@app.route('/api/yfinance/history')
def get_history():
    symbol = request.args.get('symbol')
    period = request.args.get('period', '60d')
    
    if not symbol:
        return jsonify({"error": "symbol parameter required"}), 400
    
    try:
        # Ensure symbol has proper suffix for Indian stocks
        if not (symbol.endswith('.NS') or symbol.endswith('.BO') or '.' not in symbol):
            # Default to NSE for Indian symbols without suffix
            if symbol.isupper() and len(symbol) <= 10:
                pass  # Let yfinance handle it
        
        ticker = yf.Ticker(symbol)
        hist = ticker.history(period=period)
        
        if hist.empty:
            return jsonify({"error": f"No data for {symbol}"}), 404
        
        # Convert to Alpha Vantage-like format
        time_series = {}
        for idx, row in hist.iterrows():
            date_str = idx.strftime('%Y-%m-%d')
            time_series[date_str] = {
                '1. open': str(round(row['Open'], 2)),
                '2. high': str(round(row['High'], 2)),
                '3. low': str(round(row['Low'], 2)),
                '4. close': str(round(row['Close'], 2)),
                '5. volume': str(int(row['Volume']))
            }
        
        dates = sorted(time_series.keys())
        
        return jsonify({
            "source": "yfinance",
            "data": {"Time Series (Daily)": time_series}
        })
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/api/yfinance/info')
def get_info():
    symbol = request.args.get('symbol')
    if not symbol:
        return jsonify({"error": "symbol parameter required"}), 400
    
    try:
        ticker = yf.Ticker(symbol)
        info = ticker.info
        return jsonify({"source": "yfinance", "data": info})
    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == '__main__':
    print("yfinance service starting on port 3009...")
    app.run(host='0.0.0.0', port=3009, debug=False)