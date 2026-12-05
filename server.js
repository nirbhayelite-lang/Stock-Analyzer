import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3008;

// API Keys
const ALPHA_VANTAGE_API_KEY = 'FBQVVDIO3U6ZFJ8S';
const ALPHA_VANTAGE_BASE = 'https://www.alphavantage.co/query';
const FINNHUB_API_KEY = 'dc5cfehr01qochf1bfegdc5cfehr01qochf1bff0';
const FINNHUB_BASE = 'https://finnhub.io/api/v1';
const TWELVE_DATA_API_KEY = '982f67597a204b0db4f277ef81480d43';
const TWELVE_DATA_BASE = 'https://api.twelvedata.com';

// USD to INR conversion rate (approximate, can be made dynamic)
const USD_TO_INR = 83.5;

// Symbol normalization for common Indian stocks (maps to yfinance/Alpha Vantage formats)
const SYMBOL_MAP = {
  // NSE format (.NS)
  'RELIANCE': 'RELIANCE.NS',
  'TCS': 'TCS.NS',
  'INFY': 'INFY.NS',
  'HDFCBANK': 'HDFCBANK.NS',
  'ICICIBANK': 'ICICIBANK.NS',
  'HINDUNILVR': 'HINDUNILVR.NS',
  'ITC': 'ITC.NS',
  'SBIN': 'SBIN.NS',
  'BHARTIARTL': 'BHARTIARTL.NS',
  'KOTAKBANK': 'KOTAKBANK.NS',
  'LT': 'LT.NS',
  'ASIANPAINT': 'ASIANPAINT.NS',
  'MARUTI': 'MARUTI.NS',
  'SUNPHARMA': 'SUNPHARMA.NS',
  'TITAN': 'TITAN.NS',
  'ULTRACEMCO': 'ULTRACEMCO.NS',
  'WIPRO': 'WIPRO.NS',
  'ONGC': 'ONGC.NS',
  'NTPC': 'NTPC.NS',
  'POWERGRID': 'POWERGRID.NS',
  'COALINDIA': 'COALINDIA.NS',
  'BAJFINANCE': 'BAJFINANCE.NS',
  'BAJAJFINSV': 'BAJAJFINSV.NS',
  'HCLTECH': 'HCLTECH.NS',
  'TECHM': 'TECHM.NS',
  'ADANIPORTS': 'ADANIPORTS.NS',
  'ADANIENT': 'ADANIENT.NS',
  'JSWSTEEL': 'JSWSTEEL.NS',
  'TATASTEEL': 'TATASTEEL.NS',
  'HINDALCO': 'HINDALCO.NS',
  'INDUSINDBK': 'INDUSINDBK.NS',
  'CIPLA': 'CIPLA.NS',
  'DRREDDY': 'DRREDDY.NS',
  'EICHERMOT': 'EICHERMOT.NS',
  'GRASIM': 'GRASIM.NS',
  'HEROMOTOCO': 'HEROMOTOCO.NS',
  'BPCL': 'BPCL.NS',
  'TATAMOTORS': 'TATAMOTORS.NS',
  'M&M': 'M&M.NS',
  'BAJAJ-AUTO': 'BAJAJ-AUTO.NS',
  'DIVISLAB': 'DIVISLAB.NS',

  // Tata Group stocks - NSE (.NS)
  'TATASTEEL': 'TATASTEEL.NS',
  'TATACONSUM': 'TATACONSUM.NS',
  'TATAPOWER': 'TATAPOWER.NS',
  'TATAPOWER.NS': 'TATAPOWER.NS',
  'TATAINVEST': 'TATAINVEST.NS',
  'TATAINVEST.NS': 'TATAINVEST.NS',
  'TATATECH': 'TATATECH.NS',
  'TATATECH.NS': 'TATATECH.NS',
  'TATACOMM': 'TATACOMM.NS',
  'TATACOMM.NS': 'TATACOMM.NS',
  'TATAMETALI': 'TATAMETALI.NS',
  'TATAMETALI.NS': 'TATAMETALI.NS',
  'TATAELXSI': 'TATAELXSI.NS',
  'TATAELXSI.NS': 'TATAELXSI.NS',
  'TATASTEEL.NS': 'TATASTEEL.NS',
  'TATAMOTORS.NS': 'TATAMOTORS.NS',
  'TCS.NS': 'TCS.NS',
  'TITAN.NS': 'TITAN.NS',
  'TATACONSUM.NS': 'TATACONSUM.NS',

  // Tata Group stocks - BSE (.BO)  
  'TATASTEEL.BO': 'TATASTEEL.BO',
  'TATAMOTORS.BO': 'TATAMOTORS.BO',
  'TCS.BO': 'TCS.BO',
  'TITAN.BO': 'TITAN.BO',
  'TATACONSUM.BO': 'TATACONSUM.BO',
  'TATAPOWER.BO': 'TATAPOWER.BO',
  'TATAELXSI.BO': 'TATAELXSI.BO',
  'TATACOMM.BO': 'TATACOMM.BO',
  'APOLLOHOSP': 'APOLLOHOSP.NS',
  'BRITANNIA': 'BRITANNIA.NS',
  'NESTLEIND': 'NESTLEIND.NS',
  'TATACONSUM': 'TATACONSUM.NS',
  'HDFCLIFE': 'HDFCLIFE.NS',
  'SBILIFE': 'SBILIFE.NS',
  'ICICIPRULI': 'ICICIPRULI.NS',
  'PIDILITIND': 'PIDILITIND.NS',
  'SHREECEM': 'SHREECEM.NS',
  'AMBUJACEM': 'AMBUJACEM.NS',
  'ACC': 'ACC.NS',
  'VEDL': 'VEDL.NS',
  'GAIL': 'GAIL.NS',
  'IOC': 'IOC.NS',
  'RECLTD': 'RECLTD.NS',
  'PFC': 'PFC.NS',
  'NHPC': 'NHPC.NS',
  'SJVN': 'SJVN.NS',
  'IRFC': 'IRFC.NS',
  'IRCON': 'IRCON.NS',
  'RVNL': 'RVNL.NS',
  'HAL': 'HAL.NS',
  'BEL': 'BEL.NS',
  'BDL': 'BDL.NS',
  'MDL': 'MDL.NS',
  'GRSE': 'GRSE.NS',
  'COCHINSHIP': 'COCHINSHIP.NS',
  'MAZDOCK': 'MAZDOCK.NS',
  'GMDCLTD': 'GMDCLTD.NS',
  'NMDC': 'NMDC.NS',
  'SAIL': 'SAIL.NS',
  'HINDZINC': 'HINDZINC.NS',
  'NATIONALUM': 'NATIONALUM.NS',
  'JINDALSTEL': 'JINDALSTEL.NS',
  'WELCORP': 'WELCORP.NS',
  'APLAPOLLO': 'APLAPOLLO.NS',
  'RATNAMANI': 'RATNAMANI.NS',
  'SKFINDIA': 'SKFINDIA.NS',
  'TIMKEN': 'TIMKEN.NS',
  'SCHAEFFLER': 'SCHAEFFLER.NS',
  'NRBBEARING': 'NRBBEARING.NS',
  'KENNAMETAL': 'KENNAMETAL.NS',
  'GARWALLROP': 'GARWALLROP.NS',
  'WELSPUNIND': 'WELSPUNIND.NS',
  'TRIDENT': 'TRIDENT.NS',
  'RAYMOND': 'RAYMOND.NS',
  'VARDHMAN': 'VARDHMAN.NS',
  'KPRMILL': 'KPRMILL.NS',
  'ARVIND': 'ARVIND.NS',
  'ALOKINDS': 'ALOKINDS.NS',
  'SIYARAM': 'SIYARAM.NS',
  'MAYURUNIQ': 'MAYURUNIQ.NS',
  'SPAPPHARM': 'SPAPPHARM.NS',
  'AJANTPHARM': 'AJANTPHARM.NS',
  'LUPIN': 'LUPIN.NS',
  'AUROPHARMA': 'AUROPHARMA.NS',
  'TORNTPHARM': 'TORNTPHARM.NS',
  'ZYDUSLIFE': 'ZYDUSLIFE.NS',
  'ALKEM': 'ALKEM.NS',
  'GLENMARK': 'GLENMARK.NS',
  'BIOCON': 'BIOCON.NS',
  'LAURUSLABS': 'LAURUSLABS.NS',
  'MANKIND': 'MANKIND.NS',
  'ERIS': 'ERIS.NS',
  'SOLARA': 'SOLARA.NS',
  'NATCOPHARM': 'NATCOPHARM.NS',
  'GRANULES': 'GRANULES.NS',
  'STRIDES': 'STRIDES.NS',
  'SEQUENT': 'SEQUENT.NS',
  'CAPLIN': 'CAPLIN.NS',
  'JBCHEPHARM': 'JBCHEPHARM.NS',
  'PFIZER': 'PFIZER.NS',
  'SANOFI': 'SANOFI.NS',
  'GLAXO': 'GLAXO.NS',
  'ABBOTINDIA': 'ABBOTINDIA.NS',
  'PROCTER': 'PROCTER.NS',
  'COLPAL': 'COLPAL.NS',
  'DABUR': 'DABUR.NS',
  'MARICO': 'MARICO.NS',
  'GODREJCP': 'GODREJCP.NS',
  'EMAMILTD': 'EMAMILTD.NS',
  'JYOTHYLAB': 'JYOTHYLAB.NS',
  'BAJAJCON': 'BAJAJCON.NS',
  'HAVELLS': 'HAVELLS.NS',
  'CROMPTON': 'CROMPTON.NS',
  'VOLTAS': 'VOLTAS.NS',
  'BLUESTARCO': 'BLUESTARCO.NS',
  'AMBER': 'AMBER.NS',
  'DIXON': 'DIXON.NS',
  'POLYCAB': 'POLYCAB.NS',
  'FINOLEX': 'FINOLEX.NS',
  'KEI': 'KEI.NS',
  'RRKABEL': 'RRKABEL.NS',
  'HAVELLS': 'HAVELLS.NS',
  'ORIENTELEC': 'ORIENTELEC.NS',
  'SYMPHONY': 'SYMPHONY.NS',
  'TTKPRESTIG': 'TTKPRESTIG.NS',
  'BUTTERFLY': 'BUTTERFLY.NS',
  'STOVEKRAFT': 'STOVEKRAFT.NS',
  'CERA': 'CERA.NS',
  'KAJARIACER': 'KAJARIACER.NS',
  'SOMANYCERA': 'SOMANYCERA.NS',
  'ASIANTILES': 'ASIANTILES.NS',
  'ORIENTCEM': 'ORIENTCEM.NS',
  'PRISMCEM': 'PRISMCEM.NS',
  'JKCEMENT': 'JKCEMENT.NS',
  'HEIDELBERG': 'HEIDELBERG.NS',
  'DALMIACEM': 'DALMIACEM.NS',
  'RAMCOCEM': 'RAMCOCEM.NS',
  'BIRLACORPN': 'BIRLACORPN.NS',
  'MANGALMCEM': 'MANGALMCEM.NS',
  'SAGARCEM': 'SAGARCEM.NS',
  'KCP': 'KCP.NS',
  'DELTACORP': 'DELTACORP.NS',
  'EASEMYTRIP': 'EASEMYTRIP.NS',
  'IXIGO': 'IXIGO.NS',
  'YATRA': 'YATRA.NS',
  'THOMASCOOK': 'THOMASCOOK.NS',
  'COXKINGS': 'COXKINGS.NS',
  'TCI': 'TCI.NS',
  'VRLLOG': 'VRLLOG.NS',
  'GATI': 'GATI.NS',
  'BLUEDART': 'BLUEDART.NS',
  'DTDC': 'DTDC.NS',
  'SAFEXPRESS': 'SAFEXPRESS.NS',
  'MAHLOG': 'MAHLOG.NS',
  'TVSLOG': 'TVSLOG.NS',
  'XPROINDIA': 'XPROINDIA.NS',
  'SUPREMEIND': 'SUPREMEIND.NS',
  'NILKAMAL': 'NILKAMAL.NS',
  'TIMEXGROUP': 'TIMEXGROUP.NS',
  'KAJARIACER': 'KAJARIACER.NS',
  'RAJESHEXPO': 'RAJESHEXPO.NS',
  'GOKALDAS': 'GOKALDAS.NS',
  'LOVABLE': 'LOVABLE.NS',
  'MONTECARLO': 'MONTECARLO.NS',
  'SPENCERS': 'SPENCERS.NS',
  'TRENT': 'TRENT.NS',
  'SHOPPERS': 'SHOPPERS.NS',
  'AVENUE': 'AVENUE.NS',
  'DMART': 'DMART.NS',
  'METROBRAND': 'METROBRAND.NS',
  'RELAXO': 'RELAXO.NS',
  'BATA': 'BATA.NS',
  'LIBERTY': 'LIBERTY.NS',
  'KHADIM': 'KHADIM.NS',
  'RELAXO': 'RELAXO.NS',
  'MIRZA': 'MIRZA.NS',
  'CAMPUS': 'CAMPUS.NS',
  'ASTRAL': 'ASTRAL.NS',
  'PRINCEPIPE': 'PRINCEPIPE.NS',
  'SUPREMEIND': 'SUPREMEIND.NS',
  'FINOLEX': 'FINOLEX.NS',
  'ASTRAL': 'ASTRAL.NS',
  'ASHOKLEY': 'ASHOKLEY.NS',
  'EICHERMOT': 'EICHERMOT.NS',
  'M&M': 'M&M.NS',
  'TATAMOTORS': 'TATAMOTORS.NS',
  'MARUTI': 'MARUTI.NS',
  'BAJAJ-AUTO': 'BAJAJ-AUTO.NS',
  'HEROMOTOCO': 'HEROMOTOCO.NS',
  'TVSMOTOR': 'TVSMOTOR.NS',
  'MOTHERSUMI': 'MOTHERSUMI.NS',
  'BOSCH': 'BOSCH.NS',
  'MOTHERSON': 'MOTHERSON.NS',
  'SUNDRMFAST': 'SUNDRMFAST.NS',
  'ENDURANCE': 'ENDURANCE.NS',
  'EXIDEIND': 'EXIDEIND.NS',
  'AMARAJABAT': 'AMARAJABAT.NS',
  'FIEMIND': 'FIEMIND.NS',
  'LUMINOUS': 'LUMINOUS.NS',
  'GABRIEL': 'GABRIEL.NS',
  'MINDA': 'MINDA.NS',
  'SUBROS': 'SUBROS.NS',
  'SANDHAR': 'SANDHAR.NS',
  'UNOMINDA': 'UNOMINDA.NS',
  'GICHOUSING': 'GICHOUSING.NS',
  'LICHSGFIN': 'LICHSGFIN.NS',
  'PNBHOUSING': 'PNBHOUSING.NS',
  'REPCOHOME': 'REPCOHOME.NS',
  'AADHARHFC': 'AADHARHFC.NS',
  'MANAPPURAM': 'MANAPPURAM.NS',
  'MUTHOOTFIN': 'MUTHOOTFIN.NS',
  'CHOLAFIN': 'CHOLAFIN.NS',
  'SHRIRAMFIN': 'SHRIRAMFIN.NS',
  'BAJFINANCE': 'BAJFINANCE.NS',
  'BAJAJFINSV': 'BAJAJFINSV.NS',
  'HDBFINANCE': 'HDBFINANCE.NS',
  'KOTAKMAHINDRA': 'KOTAKMAHINDRA.NS',
  'IDFCFIRSTB': 'IDFCFIRSTB.NS',
  'RBLBANK': 'RBLBANK.NS',
  'FEDERALBNK': 'FEDERALBNK.NS',
  'YESBANK': 'YESBANK.NS',
  'BANKBARODA': 'BANKBARODA.NS',
  'CANBK': 'CANBK.NS',
  'INDIANB': 'INDIANB.NS',
  'UNIONBANK': 'UNIONBANK.NS',
  'CENTRALBK': 'CENTRALBK.NS',
  'IOB': 'IOB.NS',
  'UCOBANK': 'UCOBANK.NS',
  'BANKOFINDIA': 'BANKOFINDIA.NS',
  'PUNJABNB': 'PUNJABNB.NS',
  'IDBI': 'IDBI.NS',
  'J&KBANK': 'J&KBANK.NS',
  'KARURVYSYA': 'KARURVYSYA.NS',
  'LAKSHMIVIL': 'LAKSHMIVIL.NS',
  'CITYUNION': 'CITYUNION.NS',
  'DCB': 'DCB.NS',
  'KARNATAKA': 'KARNATAKA.NS',
  'TMB': 'TMB.NS',
  'SOUTHBANK': 'SOUTHBANK.NS',
  'DHANIBANK': 'DHANIBANK.NS',
  'RBLBANK': 'RBLBANK.NS',
  'EQUITAS': 'EQUITAS.NS',
  'UJJIVANSFB': 'UJJIVANSFB.NS',
  'SURYODAY': 'SURYODAY.NS',
  'FINCARE': 'FINCARE.NS',
  'ESAF': 'ESAF.NS',
  'JANA': 'JANA.NS',
  'NORTHERN': 'NORTHERN.NS',
  'SVIBANK': 'SVIBANK.NS',
  'DHANLAXMI': 'DHANLAXMI.NS',
  'RATNAKAR': 'RATNAKAR.NS',
  'JAIPURBANK': 'JAIPURBANK.NS',
  'THANE': 'THANE.NS',
  'KALYAN': 'KALYAN.NS',
  'DOMBIVLI': 'DOMBIVLI.NS',
  'VASAI': 'VASAI.NS',
  'MIRA': 'MIRA.NS',
  'BHIWANDI': 'BHIWANDI.NS',
  'ULHASNAGAR': 'ULHASNAGAR.NS',
  'AMBARNATH': 'AMBARNATH.NS',
  'BADLAPUR': 'BADLAPUR.NS',
  'KALYAN': 'KALYAN.NS',
  'DOMBIVLI': 'DOMBIVLI.NS',
  'VASAI': 'VASAI.NS',
  'MIRA': 'MIRA.NS',
  'BHIWANDI': 'BHIWANDI.NS',
  'ULHASNAGAR': 'ULHASNAGAR.NS',
  'AMBARNATH': 'AMBARNATH.NS',
  'BADLAPUR': 'BADLAPUR.NS',
};

// Normalize symbol for API calls
function normalizeSymbol(symbol) {
  const upper = symbol.toUpperCase().trim();
  // Already has .NS or .BO or .BSE or is crypto
  if (upper.includes('.') || upper.includes(':')) return upper;
  // Check mapping
  if (SYMBOL_MAP[upper]) return SYMBOL_MAP[upper];
  // Default to NSE format for Indian symbols
  return upper + '.NS';
}

// Also provide BSE variant
function getBseSymbol(symbol) {
  const normalized = normalizeSymbol(symbol);
  if (normalized.endsWith('.NS')) {
    return normalized.replace('.NS', '.BO');
  }
  return normalized;
}

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Unified search - tries Alpha Vantage first, falls back to Finnhub
app.get('/api/search', async (req, res) => {
  const { q } = req.query;
  if (!q) {
    return res.status(400).json({ error: 'Query parameter q is required' });
  }

  let results = null;
  let source = 'none';

  // Try Alpha Vantage first
  try {
    const avUrl = `${ALPHA_VANTAGE_BASE}?function=SYMBOL_SEARCH&keywords=${encodeURIComponent(q)}&apikey=${ALPHA_VANTAGE_API_KEY}`;
    const avResponse = await fetch(avUrl);
    const avData = await avResponse.json();

    if (avData.bestMatches && avData.bestMatches.length > 0) {
      results = avData.bestMatches.map(match => ({
        ...match,
        symbol: match.symbol || match.displaySymbol || '',
        exchange: match.symbol ? (match.symbol.includes('.BSE') ? 'BSE' : match.symbol.includes('.NS') ? 'NSE' : 'Other') : 'Other'
      }));
      source = 'alphavantage';
    }
  } catch (e) {
    // Continue to Finnhub
  }

  // Fallback to Finnhub
  if (!results) {
    try {
      const fhUrl = `${FINNHUB_BASE}/search?q=${encodeURIComponent(q)}&token=${FINNHUB_API_KEY}`;
      const fhResponse = await fetch(fhUrl);
      const fhData = await fhResponse.json();

      if (fhData.result && fhData.result.length > 0) {
        results = fhData.result.map(match => ({
          ...match,
          exchange: match.symbol ? (match.symbol.includes('.BSE') || match.symbol.includes('.BO') ? 'BSE' : match.symbol.includes('.NS') ? 'NSE' : 'Other') : 'Other'
        }));
        source = 'finnhub';

        // Add BSE variants for NSE symbols (auto-generate .BO from .NS)
        const withBse = [];
        for (const match of results) {
          withBse.push(match);
          if (match.exchange === 'NSE' && match.symbol.endsWith('.NS')) {
            const bseSymbol = match.symbol.replace('.NS', '.BO');
            withBse.push({
              ...match,
              symbol: bseSymbol,
              displaySymbol: bseSymbol,
              exchange: 'BSE'
            });
          }
        }
        results = withBse;
      }
    } catch (e) {
      // Continue to crypto static
    }
  }

  // Fallback for crypto symbols - search common cryptos
  if (!results || results.length === 0) {
    const cryptoSymbols = [
      { symbol: 'BTC/USD', displaySymbol: 'BTC/USD', description: 'Bitcoin / US Dollar', type: 'Crypto', exchange: 'CRYPTO' },
      { symbol: 'ETH/USD', displaySymbol: 'ETH/USD', description: 'Ethereum / US Dollar', type: 'Crypto', exchange: 'CRYPTO' },
      { symbol: 'BNB/USD', displaySymbol: 'BNB/USD', description: 'Binance Coin / US Dollar', type: 'Crypto', exchange: 'CRYPTO' },
      { symbol: 'SOL/USD', displaySymbol: 'SOL/USD', description: 'Solana / US Dollar', type: 'Crypto', exchange: 'CRYPTO' },
      { symbol: 'XRP/USD', displaySymbol: 'XRP/USD', description: 'Ripple / US Dollar', type: 'Crypto', exchange: 'CRYPTO' },
      { symbol: 'ADA/USD', displaySymbol: 'ADA/USD', description: 'Cardano / US Dollar', type: 'Crypto', exchange: 'CRYPTO' },
      { symbol: 'DOGE/USD', displaySymbol: 'DOGE/USD', description: 'Dogecoin / US Dollar', type: 'Crypto', exchange: 'CRYPTO' },
      { symbol: 'MATIC/USD', displaySymbol: 'MATIC/USD', description: 'Polygon / US Dollar', type: 'Crypto', exchange: 'CRYPTO' },
      { symbol: 'DOT/USD', displaySymbol: 'DOT/USD', description: 'Polkadot / US Dollar', type: 'Crypto', exchange: 'CRYPTO' },
      { symbol: 'AVAX/USD', displaySymbol: 'AVAX/USD', description: 'Avalanche / US Dollar', type: 'Crypto', exchange: 'CRYPTO' },
      { symbol: 'LINK/USD', displaySymbol: 'LINK/USD', description: 'Chainlink / US Dollar', type: 'Crypto', exchange: 'CRYPTO' },
      { symbol: 'UNI/USD', displaySymbol: 'UNI/USD', description: 'Uniswap / US Dollar', type: 'Crypto', exchange: 'CRYPTO' },
      { symbol: 'LTC/USD', displaySymbol: 'LTC/USD', description: 'Litecoin / US Dollar', type: 'Crypto', exchange: 'CRYPTO' },
      { symbol: 'BCH/USD', displaySymbol: 'BCH/USD', description: 'Bitcoin Cash / US Dollar', type: 'Crypto', exchange: 'CRYPTO' },
      { symbol: 'ATOM/USD', displaySymbol: 'ATOM/USD', description: 'Cosmos / US Dollar', type: 'Crypto', exchange: 'CRYPTO' },
      { symbol: 'ETC/USD', displaySymbol: 'ETC/USD', description: 'Ethereum Classic / US Dollar', type: 'Crypto', exchange: 'CRYPTO' },
      { symbol: 'FIL/USD', displaySymbol: 'FIL/USD', description: 'Filecoin / US Dollar', type: 'Crypto', exchange: 'CRYPTO' },
      { symbol: 'NEAR/USD', displaySymbol: 'NEAR/USD', description: 'NEAR Protocol / US Dollar', type: 'Crypto', exchange: 'CRYPTO' },
      { symbol: 'ALGO/USD', displaySymbol: 'ALGO/USD', description: 'Algorand / US Dollar', type: 'Crypto', exchange: 'CRYPTO' },
      { symbol: 'ICP/USD', displaySymbol: 'ICP/USD', description: 'Internet Computer / US Dollar', type: 'Crypto', exchange: 'CRYPTO' },
    ];

    const filtered = cryptoSymbols.filter(c =>
      c.symbol.toLowerCase().includes(q.toLowerCase()) ||
      c.description.toLowerCase().includes(q.toLowerCase())
    );

    if (filtered.length > 0) {
      results = filtered;
      source = 'crypto-static';
    }
  }

  if (results && results.length > 0) {
    return res.json({ source, results });
  }

  res.json({ source: 'none', results: [] });
});

// Get daily time series data - tries Twelve Data first (best for Indian), then Alpha Vantage, then Finnhub
app.get('/api/daily', async (req, res) => {
  const { symbol } = req.query;
  if (!symbol) {
    return res.status(400).json({ error: 'Symbol parameter is required' });
  }

  // Try Twelve Data first (best for Indian stocks, 800/day free)
  try {
    const url = `${TWELVE_DATA_BASE}/time_series?symbol=${encodeURIComponent(symbol)}&interval=1day&outputsize=60&apikey=${TWELVE_DATA_API_KEY}`;
    const response = await fetch(url);
    const data = await response.json();
    
    if (data.values && data.values.length > 0) {
      const timeSeries = {};
      data.values.forEach(v => {
        timeSeries[v.datetime] = {
          '1. open': v.open,
          '2. high': v.high,
          '3. low': v.low,
          '4. close': v.close,
          '5. volume': v.volume
        };
      });
      return res.json({ source: 'twelvedata', data: { 'Time Series (Daily)': timeSeries } });
    }
  } catch (e) {
    // Continue to Alpha Vantage
  }

  // Try Alpha Vantage
  try {
    const url = `${ALPHA_VANTAGE_BASE}?function=TIME_SERIES_DAILY&symbol=${encodeURIComponent(symbol)}&outputsize=compact&apikey=${ALPHA_VANTAGE_API_KEY}`;
    const response = await fetch(url);
    const data = await response.json();
    
    if (!data['Error Message'] && !data['Note'] && !data['Information'] && data['Time Series (Daily)']) {
      return res.json({ source: 'alphavantage', data });
    }
  } catch (e) {
    // Continue to Finnhub
  }

  // Fallback to Finnhub
  try {
    const to = Math.floor(Date.now() / 1000);
    const from = to - 30 * 24 * 60 * 60; // 30 days ago
    const url = `${FINNHUB_BASE}/stock/candle?symbol=${encodeURIComponent(symbol)}&resolution=D&from=${from}&to=${to}&token=${FINNHUB_API_KEY}`;
    const response = await fetch(url);
    const data = await response.json();
    
    if (data.s === 'ok') {
      const timeSeries = {};
      data.t.forEach((timestamp, i) => {
        const date = new Date(timestamp * 1000).toISOString().split('T')[0];
        timeSeries[date] = {
          '1. open': data.o[i].toString(),
          '2. high': data.h[i].toString(),
          '3. low': data.l[i].toString(),
          '4. close': data.c[i].toString(),
          '5. volume': data.v[i].toString()
        };
      });
      return res.json({ source: 'finnhub', data: { 'Time Series (Daily)': timeSeries } });
    }
  } catch (e) {
    // Continue to yfinance
  }
  
  // Final fallback to yfinance (works for all stocks)
  try {
    const url = `http://localhost:3009/api/yfinance/history?symbol=${encodeURIComponent(symbol)}&period=60d`;
    const response = await fetch(url);
    const data = await response.json();
    
    if (data.data && data.data['Time Series (Daily)']) {
      return res.json({ source: 'yfinance', data: data.data });
    }
  } catch (e) {
    // Continue to error
  }

  res.status(404).json({ error: 'Symbol not found or API limit exceeded' });
});

// Get intraday data
app.get('/api/intraday', async (req, res) => {
  const { symbol, interval = '5min' } = req.query;
  if (!symbol) {
    return res.status(400).json({ error: 'Symbol parameter is required' });
  }

  const resolutionMap = { '1min': '1', '5min': '5', '15min': '15', '30min': '30', '60min': '60' };
  const resolution = resolutionMap[interval] || '5';

  // Try Twelve Data
  try {
    const url = `${TWELVE_DATA_BASE}/time_series?symbol=${encodeURIComponent(symbol)}&interval=${interval}&outputsize=100&apikey=${TWELVE_DATA_API_KEY}`;
    const response = await fetch(url);
    const data = await response.json();
    
    if (data.values && data.values.length > 0) {
      const timeSeries = {};
      data.values.forEach(v => {
        timeSeries[v.datetime] = {
          '1. open': v.open,
          '2. high': v.high,
          '3. low': v.low,
          '4. close': v.close,
          '5. volume': v.volume
        };
      });
      return res.json({ source: 'twelvedata', data: { [`Time Series (${interval})`]: timeSeries } });
    }
  } catch (e) {
    // Continue to Alpha Vantage
  }

  // Try Alpha Vantage
  try {
    const url = `${ALPHA_VANTAGE_BASE}?function=TIME_SERIES_INTRADAY&symbol=${encodeURIComponent(symbol)}&interval=${interval}&outputsize=compact&apikey=${ALPHA_VANTAGE_API_KEY}`;
    const response = await fetch(url);
    const data = await response.json();
    
    if (!data['Error Message'] && !data['Note'] && !data['Information'] && data[`Time Series (${interval})`]) {
      return res.json({ source: 'alphavantage', data });
    }
  } catch (e) {
    // Continue to Finnhub
  }

  // Fallback to Finnhub
  try {
    const to = Math.floor(Date.now() / 1000);
    const from = to - 7 * 24 * 60 * 60; // 7 days ago
    const url = `${FINNHUB_BASE}/stock/candle?symbol=${encodeURIComponent(symbol)}&resolution=${resolution}&from=${from}&to=${to}&token=${FINNHUB_API_KEY}`;
    const response = await fetch(url);
    const data = await response.json();
    
    if (data.s === 'ok') {
      const timeSeries = {};
      data.t.forEach((timestamp, i) => {
        const date = new Date(timestamp * 1000).toISOString();
        timeSeries[date] = {
          '1. open': data.o[i].toString(),
          '2. high': data.h[i].toString(),
          '3. low': data.l[i].toString(),
          '4. close': data.c[i].toString(),
          '5. volume': data.v[i].toString()
        };
      });
      return res.json({ source: 'finnhub', data: { [`Time Series (${interval})`]: timeSeries } });
    }
  } catch (e) {
    // Continue to error
  }

  res.status(404).json({ error: 'Symbol not found or API limit exceeded' });
});

// Get company overview / profile
app.get('/api/overview', async (req, res) => {
  const { symbol } = req.query;
  if (!symbol) {
    return res.status(400).json({ error: 'Symbol parameter is required' });
  }

  // Try Alpha Vantage
  try {
    const url = `${ALPHA_VANTAGE_BASE}?function=OVERVIEW&symbol=${encodeURIComponent(symbol)}&apikey=${ALPHA_VANTAGE_API_KEY}`;
    const response = await fetch(url);
    const data = await response.json();
    
    if (Object.keys(data).length > 0 && !data['Note'] && !data['Information']) {
      return res.json({ source: 'alphavantage', data });
    }
  } catch (e) {
    // Continue to Finnhub
  }

  // Fallback to Finnhub profile
  try {
    const url = `${FINNHUB_BASE}/stock/profile2?symbol=${encodeURIComponent(symbol)}&token=${FINNHUB_API_KEY}`;
    const response = await fetch(url);
    const data = await response.json();
    
    if (Object.keys(data).length > 0) {
      return res.json({ source: 'finnhub', data });
    }
  } catch (e) {
    // Continue to error
  }

  res.status(404).json({ error: 'Company overview not found' });
});

// Crypto endpoints using Finnhub (supports crypto symbols like BINANCE:BTCUSDT)
app.get('/api/crypto/symbols', async (req, res) => {
  try {
    const url = `${FINNHUB_BASE}/crypto/symbol?exchange=BINANCE&token=${FINNHUB_API_KEY}`;
    const response = await fetch(url);
    const data = await response.json();
    res.json({ source: 'finnhub', data });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch crypto symbols' });
  }
});

app.get('/api/crypto/candles', async (req, res) => {
  const { symbol, resolution = 'D', from, to } = req.query;
  if (!symbol) {
    return res.status(400).json({ error: 'Symbol parameter is required' });
  }

  try {
    const endTime = to ? parseInt(to) : Math.floor(Date.now() / 1000);
    const startTime = from ? parseInt(from) : endTime - 90 * 24 * 60 * 60; // 90 days default
    
    const url = `${FINNHUB_BASE}/crypto/candle?symbol=${encodeURIComponent(symbol)}&resolution=${resolution}&from=${startTime}&to=${endTime}&token=${FINNHUB_API_KEY}`;
    const response = await fetch(url);
    const data = await response.json();
    
    if (data.s === 'ok') {
      const timeSeries = {};
      data.t.forEach((timestamp, i) => {
        const date = new Date(timestamp * 1000).toISOString().split('T')[0];
        timeSeries[date] = {
          '1. open': data.o[i].toString(),
          '2. high': data.h[i].toString(),
          '3. low': data.l[i].toString(),
          '4. close': data.c[i].toString(),
          '5. volume': data.v[i].toString()
        };
      });
      res.json({ source: 'finnhub', data: { 'Time Series (Daily)': timeSeries } });
    } else {
      res.status(404).json({ error: 'Crypto symbol not found' });
    }
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch crypto data' });
  }
});

// Advanced prediction using multiple technical indicators
function predictTrendAdvanced(closes, highs, lows, volumes, daysAhead = 5) {
  if (closes.length < 20) return { direction: 'FLAT', confidence: 0, expectedReturn: 0, predictedPrice: closes[closes.length - 1] };
  
  const n = closes.length;
  const lastClose = closes[n - 1];
  
  // 1. Linear Regression (trend)
  const x = Array.from({ length: n }, (_, i) => i);
  const sumX = x.reduce((a, b) => a + b, 0);
  const sumY = closes.reduce((a, b) => a + b, 0);
  const sumXY = x.reduce((sum, xi, i) => sum + xi * closes[i], 0);
  const sumX2 = x.reduce((sum, xi) => sum + xi * xi, 0);
  const slope = (n * sumXY - sumX * sumY) / (n * sumX2 - sumX * sumX);
  const intercept = (sumY - slope * sumX) / n;
  const lrPredicted = intercept + slope * (n + daysAhead - 1);
  const lrReturn = ((lrPredicted - lastClose) / lastClose) * 100;
  
  // 2. Moving Averages
  const ma5 = closes.slice(-5).reduce((a, b) => a + b, 0) / 5;
  const ma10 = closes.slice(-10).reduce((a, b) => a + b, 0) / 10;
  const ma20 = closes.slice(-20).reduce((a, b) => a + b, 0) / 20;
  const maSignal = (ma5 > ma10 && ma10 > ma20) ? 1 : (ma5 < ma10 && ma10 < ma20) ? -1 : 0;
  
  // 3. Momentum (rate of change)
  const roc10 = ((closes[n - 1] - closes[n - 11]) / closes[n - 11]) * 100;
  const roc5 = ((closes[n - 1] - closes[n - 6]) / closes[n - 6]) * 100;
  
  // 4. RSI (14-period)
  let gains = 0, losses = 0;
  for (let i = n - 14; i < n; i++) {
    const change = closes[i] - closes[i - 1];
    if (change > 0) gains += change;
    else losses -= change;
  }
  const rs = losses === 0 ? 100 : gains / losses;
  const rsi = 100 - (100 / (1 + rs));
  const rsiSignal = rsi > 70 ? -1 : rsi < 30 ? 1 : 0;
  
  // 5. Bollinger Bands position
  const ma20Slice = closes.slice(-20);
  const std20 = Math.sqrt(ma20Slice.reduce((sum, v) => sum + Math.pow(v - ma20, 2), 0) / 20);
  const upperBand = ma20 + 2 * std20;
  const lowerBand = ma20 - 2 * std20;
  const bbPosition = (lastClose - lowerBand) / (upperBand - lowerBand);
  const bbSignal = bbPosition > 0.8 ? -1 : bbPosition < 0.2 ? 1 : 0;
  
  // 6. Volume trend
  const avgVol = volumes.slice(-20).reduce((a, b) => a + b, 0) / 20;
  const recentVol = volumes.slice(-5).reduce((a, b) => a + b, 0) / 5;
  const volSignal = recentVol > avgVol * 1.2 ? 1 : recentVol < avgVol * 0.8 ? -1 : 0;
  
  // 7. Support/Resistance levels
  const recentHighs = highs.slice(-20);
  const recentLows = lows.slice(-20);
  const resistance = Math.max(...recentHighs);
  const support = Math.min(...recentLows);
  const srPosition = (lastClose - support) / (resistance - support);
  const srSignal = srPosition > 0.8 ? -1 : srPosition < 0.2 ? 1 : 0;
  
  // Weighted ensemble prediction
  const weights = {
    lr: 0.25,
    ma: 0.20,
    momentum: 0.15,
    rsi: 0.15,
    bb: 0.10,
    volume: 0.10,
    sr: 0.05
  };
  
  const signals = {
    lr: lrReturn > 2 ? 1 : lrReturn < -2 ? -1 : 0,
    ma: maSignal,
    momentum: roc10 > 5 ? 1 : roc10 < -5 ? -1 : 0,
    rsi: rsiSignal,
    bb: bbSignal,
    volume: volSignal,
    sr: srSignal
  };
  
  const weightedSignal = Object.keys(weights).reduce((sum, key) => sum + weights[key] * signals[key], 0);
  
  // Expected return based on weighted signal and historical volatility
  const returns = [];
  for (let i = 1; i < n; i++) {
    returns.push((closes[i] - closes[i - 1]) / closes[i - 1]);
  }
  const avgReturn = returns.reduce((a, b) => a + b, 0) / returns.length;
  const volatility = Math.sqrt(returns.reduce((sum, r) => sum + Math.pow(r - avgReturn, 2), 0) / returns.length);
  
  const expectedDailyReturn = weightedSignal * volatility;
  const expectedReturn = expectedDailyReturn * daysAhead * 100;
  const predictedPrice = lastClose * (1 + expectedReturn / 100);
  
  // Confidence based on signal agreement
  const signalValues = Object.values(signals);
  const agreement = signalValues.filter(v => v === 1).length + signalValues.filter(v => v === -1).length;
  const confidence = Math.round(Math.min(95, Math.max(10, Math.abs(weightedSignal) * 100 + (agreement / signalValues.length) * 30)));
  
  let direction = 'FLAT';
  if (expectedReturn > 1.5) direction = 'RISE';
  else if (expectedReturn < -1.5) direction = 'FALL';
  
  return {
    direction,
    confidence,
    expectedReturn: Math.round(expectedReturn * 100) / 100,
    predictedPrice: Math.round(predictedPrice * 100) / 100,
    slope: Math.round(slope * 10000) / 10000,
    indicators: {
      rsi: Math.round(rsi),
      ma5: Math.round(ma5 * 100) / 100,
      ma10: Math.round(ma10 * 100) / 100,
      ma20: Math.round(ma20 * 100) / 100,
      roc10: Math.round(roc10 * 100) / 100,
      bbPosition: Math.round(bbPosition * 100),
      weightedSignal: Math.round(weightedSignal * 10000) / 10000
    }
  };
}

// Unified prediction endpoint - works for stocks and crypto
app.get('/api/predict', async (req, res) => {
  const { symbol, type = 'stock' } = req.query;
  if (!symbol) {
    return res.status(400).json({ error: 'Symbol parameter is required' });
  }

  // Normalize symbol for Indian stocks
  const normalizedSymbol = type === 'stock' ? normalizeSymbol(symbol) : symbol;

  let timeSeries = null;
  let source = '';
  let dates = [];

  if (type === 'crypto') {
    // Fetch crypto data from Twelve Data first (supports crypto)
    try {
      const url = `${TWELVE_DATA_BASE}/time_series?symbol=${encodeURIComponent(normalizedSymbol)}&interval=1day&outputsize=100&apikey=${TWELVE_DATA_API_KEY}`;
      const response = await fetch(url);
      const data = await response.json();
      
      if (data.values && data.values.length > 0) {
        timeSeries = {};
        data.values.forEach(v => {
          timeSeries[v.datetime] = {
            '1. open': v.open,
            '2. high': v.high,
            '3. low': v.low,
            '4. close': v.close,
            '5. volume': v.volume || '0'
          };
        });
        source = 'twelvedata';
        dates = Object.keys(timeSeries).sort();
      }
    } catch (e) {
      // Continue to Finnhub
    }
    
    // Fallback to Finnhub
    if (!timeSeries) {
      try {
        const to = Math.floor(Date.now() / 1000);
        const from = to - 90 * 24 * 60 * 60;
        const url = `${FINNHUB_BASE}/crypto/candle?symbol=${encodeURIComponent(symbol)}&resolution=D&from=${from}&to=${to}&token=${FINNHUB_API_KEY}`;
        const response = await fetch(url);
        const data = await response.json();
        
        if (data.s === 'ok') {
          timeSeries = {};
          data.t.forEach((timestamp, i) => {
            const date = new Date(timestamp * 1000).toISOString().split('T')[0];
            timeSeries[date] = {
              '1. open': data.o[i].toString(),
              '2. high': data.h[i].toString(),
              '3. low': data.l[i].toString(),
              '4. close': data.c[i].toString(),
              '5. volume': data.v[i].toString()
            };
          });
          source = 'finnhub';
          dates = Object.keys(timeSeries).sort();
        }
      } catch (e) {
        return res.status(500).json({ error: 'Failed to fetch crypto data' });
      }
    }
  } else {
    // Fetch stock data - try Twelve Data first (best for Indian)
    try {
      const url = `${TWELVE_DATA_BASE}/time_series?symbol=${encodeURIComponent(symbol)}&interval=1day&outputsize=100&apikey=${TWELVE_DATA_API_KEY}`;
      const response = await fetch(url);
      const data = await response.json();
      
      if (data.values && data.values.length > 0) {
        timeSeries = {};
        data.values.forEach(v => {
          timeSeries[v.datetime] = {
            '1. open': v.open,
            '2. high': v.high,
            '3. low': v.low,
            '4. close': v.close,
            '5. volume': v.volume
          };
        });
        source = 'twelvedata';
        dates = Object.keys(timeSeries).sort();
      }
    } catch (e) {
      // Continue to Alpha Vantage
    }
    
    // Fallback to Alpha Vantage
    if (!timeSeries) {
      try {
        const url = `${ALPHA_VANTAGE_BASE}?function=TIME_SERIES_DAILY&symbol=${encodeURIComponent(normalizedSymbol)}&outputsize=compact&apikey=${ALPHA_VANTAGE_API_KEY}`;
        const response = await fetch(url);
        const data = await response.json();
        
        if (data['Time Series (Daily)']) {
          timeSeries = data['Time Series (Daily)'];
          source = 'alphavantage';
          dates = Object.keys(timeSeries).sort();
        }
      } catch (e) {
        // Continue to Finnhub
      }
    }
    
    // Fallback to Finnhub
    if (!timeSeries) {
      try {
        const to = Math.floor(Date.now() / 1000);
        const from = to - 365 * 24 * 60 * 60; // 1 year
        const url = `${FINNHUB_BASE}/stock/candle?symbol=${encodeURIComponent(normalizedSymbol)}&resolution=D&from=${from}&to=${to}&token=${FINNHUB_API_KEY}`;
        const response = await fetch(url);
        const data = await response.json();
        
        if (data.s === 'ok') {
          timeSeries = {};
          data.t.forEach((timestamp, i) => {
            const date = new Date(timestamp * 1000).toISOString().split('T')[0];
            timeSeries[date] = {
              '1. open': data.o[i].toString(),
              '2. high': data.h[i].toString(),
              '3. low': data.l[i].toString(),
              '4. close': data.c[i].toString(),
              '5. volume': data.v[i].toString()
            };
          });
          source = 'finnhub';
          dates = Object.keys(timeSeries).sort();
        }
      } catch (e) {
        // Continue to yfinance fallback
      }
    }
    
    // Final fallback to yfinance (works for all stocks)
    if (!timeSeries) {
      try {
        const url = `http://localhost:3009/api/yfinance/history?symbol=${encodeURIComponent(normalizedSymbol)}&period=60d`;
        const response = await fetch(url);
        const data = await response.json();
        
        if (data.data && data.data['Time Series (Daily)']) {
          timeSeries = data.data['Time Series (Daily)'];
          source = 'yfinance';
          dates = Object.keys(timeSeries).sort();
        }
      } catch (e) {
        // Continue to error
      }
    }
  }

  if (!timeSeries || dates.length === 0) {
      return res.status(404).json({ error: 'No data available for this symbol' });
    }

    // Get last 60 trading days for prediction
    const recentDates = dates.slice(-60);
    const closes = recentDates.map(d => parseFloat(timeSeries[d]['4. close']));
    const highs = recentDates.map(d => parseFloat(timeSeries[d]['2. high']));
    const lows = recentDates.map(d => parseFloat(timeSeries[d]['3. low']));
    const volumes = recentDates.map(d => parseInt(timeSeries[d]['5. volume']));
  
    const prediction = predictTrendAdvanced(closes, highs, lows, volumes, 5);
  
    // Detect if symbol is USD-based (needs conversion to INR)
    const isIndianStock = normalizedSymbol.endsWith('.NS') || normalizedSymbol.endsWith('.BO') || normalizedSymbol.endsWith('.BSE');
    const isCrypto = type === 'crypto';
    const isUSStock = type === 'stock' && !isIndianStock;
    const needsUsdToInr = isCrypto || isUSStock;
  
    // Also return the chart data (last 60 days) - convert to INR if needed
    const chartData = recentDates.map(d => ({
      date: d,
      open: needsUsdToInr ? parseFloat(timeSeries[d]['1. open']) * USD_TO_INR : parseFloat(timeSeries[d]['1. open']),
      high: needsUsdToInr ? parseFloat(timeSeries[d]['2. high']) * USD_TO_INR : parseFloat(timeSeries[d]['2. high']),
      low: needsUsdToInr ? parseFloat(timeSeries[d]['3. low']) * USD_TO_INR : parseFloat(timeSeries[d]['3. low']),
      close: needsUsdToInr ? parseFloat(timeSeries[d]['4. close']) * USD_TO_INR : parseFloat(timeSeries[d]['4. close']),
      volume: parseInt(timeSeries[d]['5. volume'])
    }));
  
    // Convert prediction prices to INR if needed
    const lastClose = chartData[chartData.length - 1].close;
    const predictedPrice = needsUsdToInr ? prediction.predictedPrice * USD_TO_INR : prediction.predictedPrice;
    const expectedReturn = prediction.expectedReturn;
  
    // Calculate verdict and budget-based returns
    let verdict = 'HOLD';
    let verdictReason = '';
  
    if (prediction.direction === 'RISE' && prediction.confidence >= 60) {
      verdict = 'BUY';
      verdictReason = `Strong bullish signal with ${prediction.confidence}% confidence. Expected return: ${expectedReturn.toFixed(2)}% over 5 days.`;
    } else if (prediction.direction === 'FALL' && prediction.confidence >= 60) {
      verdict = 'SELL';
      verdictReason = `Strong bearish signal with ${prediction.confidence}% confidence. Expected decline: ${Math.abs(expectedReturn).toFixed(2)}% over 5 days.`;
    } else if (prediction.direction === 'RISE' && prediction.confidence >= 40) {
      verdict = 'BUY';
      verdictReason = `Moderate bullish signal with ${prediction.confidence}% confidence. Expected return: ${expectedReturn.toFixed(2)}% over 5 days.`;
    } else if (prediction.direction === 'FALL' && prediction.confidence >= 40) {
      verdict = 'SELL';
      verdictReason = `Moderate bearish signal with ${prediction.confidence}% confidence. Expected decline: ${Math.abs(expectedReturn).toFixed(2)}% over 5 days.`;
    } else {
      verdict = 'HOLD';
      verdictReason = `Weak signal (${prediction.confidence}% confidence). Price likely to stay range-bound.`;
    }
  
    // Budget-based calculation (will be computed on frontend with user input)
    const budgetInfo = {
      currency: 'INR',
      currentPrice: lastClose,
      predictedPrice: predictedPrice,
      expectedReturnPercent: expectedReturn,
      verdict,
      verdictReason,
      // For frontend calculation: investAmount * (1 + expectedReturn/100)
      calculateReturns: (investAmount) => {
        const shares = investAmount / lastClose;
        const futureValue = shares * predictedPrice;
        const profit = futureValue - investAmount;
        return { shares: shares.toFixed(4), futureValue: futureValue.toFixed(2), profit: profit.toFixed(2) };
      }
    };
  
    res.json({
      symbol,
      type,
      source,
      prediction: {
        ...prediction,
        predictedPrice: Math.round(predictedPrice * 100) / 100,
        // Convert indicator values to INR if needed
        indicators: needsUsdToInr ? {
          ...prediction.indicators,
          ma5: Math.round(prediction.indicators.ma5 * USD_TO_INR * 100) / 100,
          ma10: Math.round(prediction.indicators.ma10 * USD_TO_INR * 100) / 100,
          ma20: Math.round(prediction.indicators.ma20 * USD_TO_INR * 100) / 100,
        } : prediction.indicators
      },
      chartData,
      lastUpdated: dates[dates.length - 1],
      isIndianStock,
      budgetInfo
    });
});

// Get quote (real-time price)
app.get('/api/quote', async (req, res) => {
  const { symbol } = req.query;
  if (!symbol) {
    return res.status(400).json({ error: 'Symbol parameter is required' });
  }

  try {
    const url = `${FINNHUB_BASE}/quote?symbol=${encodeURIComponent(symbol)}&token=${FINNHUB_API_KEY}`;
    const response = await fetch(url);
    const data = await response.json();
    
    if (data.c !== undefined) {
      res.json({ source: 'finnhub', data });
    } else {
      res.status(404).json({ error: 'Quote not found' });
    }
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch quote' });
  }
});

app.listen(PORT, () => {
  console.log(`Stock Analyzer running on http://localhost:${PORT}`);
});