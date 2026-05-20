import {
  Activity,
  ArrowDownRight,
  ArrowUpRight,
  BadgeDollarSign,
  BarChart3,
  Bell,
  Bot,
  BrainCircuit,
  ChevronRight,
  CircleDollarSign,
  Clock3,
  Globe2,
  Gauge,
  LineChart,
  Lock,
  MessageSquareText,
  Radar,
  Search,
  Send,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Target,
  TrendingDown,
  TrendingUp,
  WalletCards,
  Zap,
} from "lucide-react";
import React, { useEffect, useMemo, useRef, useState } from "react";

const CURRENCY_NAMES = {
  AUD: "Australian Dollar",
  CAD: "Canadian Dollar",
  CHF: "Swiss Franc",
  CNH: "Chinese Yuan",
  DKK: "Danish Krone",
  EUR: "Euro",
  GBP: "British Pound",
  HKD: "Hong Kong Dollar",
  HUF: "Hungarian Forint",
  INR: "Indian Rupee",
  JPY: "Japanese Yen",
  MXN: "Mexican Peso",
  NOK: "Norwegian Krone",
  NZD: "New Zealand Dollar",
  PLN: "Polish Zloty",
  SEK: "Swedish Krona",
  SGD: "Singapore Dollar",
  THB: "Thai Baht",
  TRY: "Turkish Lira",
  USD: "US Dollar",
  XAG: "Silver",
  XAU: "Gold",
  XPD: "Palladium",
  XPT: "Platinum",
  ZAR: "South African Rand",
};

const PAIR_CATEGORIES = ["All", "Majors", "Minors", "Exotics", "Metals"];

const HORIZONS = [
  { key: "1m", label: "1 Min", minutes: 1, penalty: 2 },
  { key: "5m", label: "5 Min", minutes: 5, penalty: 0 },
  { key: "10m", label: "10 Min", minutes: 10, penalty: 1 },
  { key: "1h", label: "1 Hr", minutes: 60, penalty: 7 },
  { key: "2h", label: "2 Hrs", minutes: 120, penalty: 12 },
];

const FX_UNIVERSE = [
  ["EUR/USD", "Majors", 1.08742, 0.8, 72, 91, "Momentum Stack"],
  ["GBP/USD", "Majors", 1.26812, 1.1, 44, 78, "Volatility Guard"],
  ["USD/JPY", "Majors", 156.318, 0.9, 63, 86, "Macro Pulse"],
  ["USD/CHF", "Majors", 0.91384, 1.0, 47, 79, "Safe Haven Net"],
  ["USD/CAD", "Majors", 1.37406, 1.3, 39, 74, "Oil Correlator"],
  ["AUD/USD", "Majors", 0.66284, 1.2, 58, 81, "Carry Flow"],
  ["NZD/USD", "Majors", 0.61172, 1.4, 55, 80, "Asia Session Pulse"],
  ["EUR/GBP", "Minors", 0.85742, 1.1, 61, 84, "Cross-Rate Arb"],
  ["EUR/JPY", "Minors", 170.062, 1.5, 66, 83, "Yield Spread"],
  ["EUR/CHF", "Minors", 0.99312, 1.3, 42, 77, "Haven Rotation"],
  ["EUR/AUD", "Minors", 1.6402, 1.7, 53, 76, "Risk Basket"],
  ["EUR/CAD", "Minors", 1.49338, 1.8, 59, 79, "Energy Hedge"],
  ["EUR/NZD", "Minors", 1.77864, 2.1, 62, 75, "Oceania Spread"],
  ["GBP/JPY", "Minors", 198.276, 2.0, 57, 80, "Volatility Guard"],
  ["GBP/CHF", "Minors", 1.15922, 1.8, 46, 73, "Haven Rotation"],
  ["GBP/AUD", "Minors", 1.9138, 2.2, 52, 76, "Risk Basket"],
  ["GBP/CAD", "Minors", 1.7421, 2.0, 48, 74, "Energy Hedge"],
  ["AUD/JPY", "Minors", 103.682, 1.8, 64, 82, "Carry Flow"],
  ["AUD/NZD", "Minors", 1.0834, 1.6, 51, 76, "Oceania Spread"],
  ["AUD/CAD", "Minors", 0.9104, 1.7, 56, 78, "Commodity Net"],
  ["AUD/CHF", "Minors", 0.6051, 1.6, 59, 79, "Risk Basket"],
  ["NZD/JPY", "Minors", 95.716, 1.9, 60, 77, "Carry Flow"],
  ["NZD/CAD", "Minors", 0.8403, 1.8, 49, 73, "Commodity Net"],
  ["NZD/CHF", "Minors", 0.5585, 1.7, 45, 72, "Haven Rotation"],
  ["CAD/JPY", "Minors", 113.768, 1.6, 67, 82, "Oil Correlator"],
  ["CAD/CHF", "Minors", 0.6651, 1.5, 54, 76, "Energy Hedge"],
  ["CHF/JPY", "Minors", 171.056, 1.9, 43, 75, "Safe Haven Net"],
  ["USD/MXN", "Exotics", 16.742, 5.4, 64, 75, "Exotic Carry"],
  ["USD/ZAR", "Exotics", 18.214, 8.2, 48, 69, "EM Risk Scan"],
  ["USD/TRY", "Exotics", 32.192, 14.5, 71, 68, "Inflation Stress"],
  ["USD/SEK", "Exotics", 10.547, 3.8, 55, 72, "Nordic Flow"],
  ["USD/NOK", "Exotics", 10.682, 4.1, 52, 71, "Energy Hedge"],
  ["USD/DKK", "Exotics", 6.858, 2.4, 58, 73, "Peg Monitor"],
  ["USD/PLN", "Exotics", 3.944, 4.8, 46, 69, "CEE Flow"],
  ["USD/HUF", "Exotics", 356.42, 9.6, 50, 67, "CEE Flow"],
  ["USD/CNH", "Exotics", 7.247, 2.7, 62, 76, "Asia Session Pulse"],
  ["USD/SGD", "Exotics", 1.349, 2.0, 57, 76, "Asia Session Pulse"],
  ["USD/HKD", "Exotics", 7.812, 1.6, 51, 78, "Peg Monitor"],
  ["USD/THB", "Exotics", 36.52, 5.6, 44, 66, "EM Risk Scan"],
  ["USD/INR", "Exotics", 83.17, 4.4, 60, 72, "Asia Session Pulse"],
  ["EUR/TRY", "Exotics", 34.998, 16.2, 69, 66, "Inflation Stress"],
  ["EUR/ZAR", "Exotics", 19.805, 9.4, 53, 68, "EM Risk Scan"],
  ["EUR/NOK", "Exotics", 11.617, 4.8, 47, 69, "Nordic Flow"],
  ["GBP/SGD", "Exotics", 1.710, 3.2, 56, 72, "Asia Session Pulse"],
  ["AUD/SGD", "Exotics", 0.894, 2.8, 58, 72, "Asia Session Pulse"],
  ["SGD/JPY", "Exotics", 115.86, 2.5, 61, 74, "Asia Carry"],
  ["NOK/JPY", "Exotics", 14.636, 3.6, 54, 68, "Nordic Flow"],
  ["TRY/JPY", "Exotics", 4.857, 8.8, 41, 63, "Inflation Stress"],
  ["ZAR/JPY", "Exotics", 8.584, 6.7, 47, 64, "EM Risk Scan"],
  ["XAU/USD", "Metals", 2421.6, 18.0, 68, 84, "Metal Momentum"],
  ["XAG/USD", "Metals", 31.482, 3.6, 61, 79, "Metal Momentum"],
  ["XPT/USD", "Metals", 1068.4, 28.0, 53, 72, "Scarcity Flow"],
  ["XPD/USD", "Metals", 984.2, 35.0, 46, 68, "Scarcity Flow"],
  ["XAU/EUR", "Metals", 2227.8, 22.0, 58, 77, "Metal Momentum"],
  ["XAU/JPY", "Metals", 379246, 185.0, 64, 73, "Safe Haven Net"],
];

const PAIRS = FX_UNIVERSE.map(([symbol, category, base, spread, sentiment, confidence, model], index) =>
  createPair({ symbol, category, base, spread, sentiment, confidence, model, index }),
);

const PAIR_SYMBOLS = PAIRS.map((pair) => pair.symbol);

const INSIGHTS = [
  "AI detected higher bid absorption near the London close with falling spread pressure.",
  "Volatility compression suggests a breakout window is forming across major USD pairs.",
  "Momentum model is weighting recent higher lows more heavily than headline flow.",
  "Risk engine reduced position sizing after a short-term liquidity gap appeared.",
  "Sentiment stream found institutions leaning defensive ahead of the next macro print.",
];

const PORTFOLIO = [
  { pair: "EUR/USD", side: "Long", lots: "2.4", entry: "1.08390", pnl: 1280, risk: "0.7%" },
  { pair: "GBP/USD", side: "Short", lots: "1.6", entry: "1.27140", pnl: 740, risk: "0.5%" },
  { pair: "USD/JPY", side: "Long", lots: "1.1", entry: "155.820", pnl: -220, risk: "0.4%" },
];

function createPair({ symbol, category, base, spread, sentiment, confidence, model, index }) {
  const [baseCurrency, quoteCurrency] = symbol.split("/");
  const categoryVolatility = {
    Majors: 0.00042,
    Minors: 0.00072,
    Exotics: 0.00145,
    Metals: 0.95,
  }[category];
  const priceScale =
    category === "Metals"
      ? Math.max(base * 0.00048, symbol.startsWith("XAG") ? 0.045 : 0.65)
      : symbol.includes("JPY") || base > 20
        ? base * 0.00032
        : Math.max(base * 0.00045, 0.00022);
  const volatility = Math.max(categoryVolatility, priceScale);
  const liquidity =
    category === "Majors" ? "Ultra" : category === "Minors" ? "High" : category === "Metals" ? "Deep" : "Fragmented";
  const volumeBase = category === "Majors" ? 17.5 : category === "Minors" ? 8.8 : category === "Metals" ? 11.2 : 3.4;
  const volume = `${(volumeBase + ((index % 7) * 0.9 + (confidence - 65) * 0.08)).toFixed(1)}B`;
  const biasDirection = sentiment >= 56 ? 1 : sentiment <= 44 ? -1 : index % 2 === 0 ? 1 : -1;
  const bias = biasDirection * volatility * 0.055;

  return {
    symbol,
    category,
    name: `${CURRENCY_NAMES[baseCurrency]} / ${CURRENCY_NAMES[quoteCurrency]}`,
    base,
    spread,
    liquidity,
    volume,
    bias,
    volatility,
    sentiment,
    confidence,
    model,
  };
}

function randomBetween(min, max) {
  return Math.random() * (max - min) + min;
}

function generateCandles(base, volatility, count = 44) {
  let price = base;

  return Array.from({ length: count }, (_, index) => {
    const open = price;
    const direction = Math.sin(index / 3.2) * volatility * 0.8 + randomBetween(-volatility, volatility);
    const close = Math.max(0.0001, open + direction);
    const high = Math.max(open, close) + randomBetween(volatility * 0.15, volatility * 1.4);
    const low = Math.min(open, close) - randomBetween(volatility * 0.15, volatility * 1.2);
    price = close;

    return { open, high, low, close };
  });
}

function formatPrice(pair, value) {
  if (pair.startsWith("XAU") || pair.startsWith("XPT") || pair.startsWith("XPD")) return value.toFixed(2);
  if (pair.startsWith("XAG")) return value.toFixed(3);
  if (pair.includes("JPY") || value >= 20) return value.toFixed(3);
  if (value >= 5) return value.toFixed(4);
  return value.toFixed(5);
}

function getPipSize(pair, price = 0) {
  if (pair.startsWith("XAU") || pair.startsWith("XPT") || pair.startsWith("XPD")) return 0.1;
  if (pair.startsWith("XAG")) return 0.01;
  return pair.includes("JPY") || price >= 10 ? 0.01 : 0.0001;
}

function getMoveUnit(market) {
  return market.category === "Metals" ? "pts" : "pips";
}

function buildForecasts(market, signal, pulse) {
  const signalDirection = signal.action === "BUY" ? 1 : -1;
  const sentimentStrength = Math.max(0.35, Math.abs(market.sentiment - 50) / 42);
  const confidenceWeight = market.confidence / 100;
  const categoryBoost = market.category === "Exotics" ? 1.45 : market.category === "Minors" ? 1.16 : market.category === "Metals" ? 1.28 : 1;
  const pipSize = getPipSize(market.symbol, market.price);
  const spreadCost = market.spread * pipSize;
  const momentumVote = Math.sin((market.ticks + pulse) / 3.4) * 0.32 + signalDirection * sentimentStrength;
  const sentimentVote = ((market.sentiment - 50) / 50) * 0.92;
  const liquidityVote = market.liquidity === "Ultra" || market.liquidity === "Deep" ? 0.22 : market.liquidity === "High" ? 0.12 : -0.1;
  const volatilityVote = market.category === "Exotics" ? -0.12 : market.category === "Metals" ? 0.08 : 0.16;
  const macroVote = Math.sign(market.bias || signalDirection) * 0.34;
  const ensembleScore = momentumVote * 0.34 + sentimentVote * 0.26 + liquidityVote * 0.14 + volatilityVote * 0.1 + macroVote * 0.16;

  return HORIZONS.map((horizon, index) => {
    const timeScale = Math.sqrt(Math.max(horizon.minutes, 1) / 10);
    const horizonWeight = horizon.minutes <= 5 ? 0.72 : horizon.minutes <= 10 ? 0.9 : 1.15;
    const pulseNoise = Math.sin((pulse + index * 3) / 3.6) * market.volatility * 0.42;
    const direction = ensembleScore >= 0 ? 1 : -1;
    const edge = Math.min(1.55, Math.abs(ensembleScore) + sentimentStrength * 0.42 + confidenceWeight * 0.28);
    const drift =
      direction *
        market.volatility *
        timeScale *
        categoryBoost *
        horizonWeight *
        (2.15 + edge) *
        confidenceWeight +
      market.bias * horizon.minutes * 0.34 +
      pulseNoise;
    const predictedPrice = Math.max(0.0001, market.price + drift);
    const riskBand = market.volatility * Math.max(0.38, timeScale) * categoryBoost * 1.7 + spreadCost;
    const movePips = (predictedPrice - market.price) / pipSize;
    const action = predictedPrice >= market.price ? "BUY" : "SELL";
    const entry = action === "BUY" ? market.price + spreadCost / 2 : market.price - spreadCost / 2;
    const takeProfit = action === "BUY" ? Math.max(predictedPrice, entry + riskBand * 0.9) : Math.min(predictedPrice, entry - riskBand * 0.9);
    const stopLoss = action === "BUY" ? entry - riskBand * 0.72 : entry + riskBand * 0.72;
    const reward = Math.abs(takeProfit - entry);
    const risk = Math.max(Math.abs(entry - stopLoss), pipSize);
    const confluence = Math.round(
      Math.max(
        52,
        Math.min(
          98,
          market.confidence -
            horizon.penalty +
            Math.abs(ensembleScore) * 18 +
            (market.liquidity === "Ultra" || market.liquidity === "Deep" ? 4 : 0),
        ),
      ),
    );

    return {
      ...horizon,
      predictedPrice,
      action,
      tone: action === "BUY" ? "bull" : "bear",
      entry,
      takeProfit,
      stopLoss,
      riskReward: reward / risk,
      confluence,
      modelEdge: Math.round(Math.abs(ensembleScore) * 100),
      confidence: confluence,
      movePips,
      low: Math.max(0.0001, predictedPrice - riskBand),
      high: predictedPrice + riskBand,
      thesis:
        action === "BUY"
          ? "Momentum and sentiment favor an upside execution window."
          : "Model flow favors downside pressure over continuation buying.",
    };
  });
}

function getSignal(market) {
  const targetMove = market.volatility * (market.category === "Exotics" ? 8.9 : 8.2);
  const stopMove = market.volatility * (market.category === "Exotics" ? 4.9 : 4.4);

  if (market.sentiment >= 56) {
    return {
      action: "BUY",
      tone: "bull",
      title: "Long Bias",
      icon: TrendingUp,
      targetMove,
      stopMove,
    };
  }

  return {
    action: "SELL",
    tone: "bear",
    title: "Short Bias",
    icon: TrendingDown,
    targetMove,
    stopMove,
  };
}

function App() {
  const [markets, setMarkets] = useState(() =>
    PAIRS.map((pair, index) => ({
      ...pair,
      price: pair.base,
      change: index % 2 === 0 ? randomBetween(0.12, 0.86) : randomBetween(-0.64, 0.22),
      ticks: 0,
    })),
  );
  const [selectedSymbol, setSelectedSymbol] = useState("EUR/USD");
  const selectedMarket = markets.find((market) => market.symbol === selectedSymbol) ?? markets[0];
  const [candles, setCandles] = useState(() =>
    generateCandles(PAIRS[0].base, PAIRS[0].volatility),
  );
  const [pulse, setPulse] = useState(0);
  const [route, setRoute] = useState(() => (window.location.pathname === "/trade" ? "trade" : "home"));

  useEffect(() => {
    const handleRoute = () => setRoute(window.location.pathname === "/trade" ? "trade" : "home");
    window.addEventListener("popstate", handleRoute);

    return () => window.removeEventListener("popstate", handleRoute);
  }, []);

  const navigate = (nextRoute, anchor) => {
    const path = nextRoute === "trade" ? "/trade" : "/";
    window.history.pushState({}, "", anchor ? `${path}${anchor}` : path);
    setRoute(nextRoute);
    if (nextRoute === "home" && anchor) {
      window.setTimeout(() => document.querySelector(anchor)?.scrollIntoView({ behavior: "smooth" }), 80);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  useEffect(() => {
    const timer = window.setInterval(() => {
      setPulse((current) => current + 1);
      setMarkets((currentMarkets) =>
        currentMarkets.map((market) => {
          const drift = randomBetween(-market.volatility, market.volatility) + market.bias;
          const newPrice = Math.max(0.0001, market.price + drift);
          const change = ((newPrice - market.base) / market.base) * 100;
          const sentimentDelta = drift >= 0 ? randomBetween(0.2, 1.4) : randomBetween(-1.4, -0.2);

          return {
            ...market,
            price: newPrice,
            change,
            sentiment: Math.max(8, Math.min(92, market.sentiment + sentimentDelta)),
            confidence: Math.max(67, Math.min(96, market.confidence + randomBetween(-0.9, 0.9))),
            ticks: market.ticks + 1,
          };
        }),
      );
    }, 1450);

    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const pair = PAIRS.find((item) => item.symbol === selectedSymbol) ?? PAIRS[0];
    setCandles(generateCandles(pair.base, pair.volatility));
  }, [selectedSymbol]);

  useEffect(() => {
    setCandles((current) => {
      const last = current[current.length - 1];
      const open = last.close;
      const volatility = selectedMarket.volatility;
      const close = Math.max(
        0.0001,
        selectedMarket.price + randomBetween(-volatility * 0.55, volatility * 0.55),
      );
      const high = Math.max(open, close) + randomBetween(volatility * 0.2, volatility * 1.4);
      const low = Math.min(open, close) - randomBetween(volatility * 0.2, volatility * 1.1);

      return [...current.slice(1), { open, high, low, close }];
    });
  }, [pulse, selectedMarket.price, selectedMarket.volatility]);

  const marketSignal = useMemo(() => getSignal(selectedMarket), [selectedMarket]);
  const portfolioValue = 128420 + Math.round(Math.sin(pulse / 1.8) * 720);
  const openPnl = PORTFOLIO.reduce((total, item) => total + item.pnl, 0) + Math.round(Math.cos(pulse) * 70);

  if (route === "trade") {
    return (
      <main className="app-shell takumi-shell">
        <div className="ambient-grid" />
        <Header onNavigate={navigate} route={route} />
        <MarketTicker markets={markets} />
        <TradePage
          candles={candles}
          market={selectedMarket}
          markets={markets}
          onPairSelect={setSelectedSymbol}
          pulse={pulse}
        />
      </main>
    );
  }

  return (
    <main className="app-shell takumi-shell">
      <div className="ambient-grid" />
      <div className="market-orbit orbit-one" />
      <div className="market-orbit orbit-two" />

      <Header onNavigate={navigate} route={route} />

      <section className="hero-section" id="top">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="status-dot" />
            Simulation Market Engine Online
          </div>
          <h1>NeuraFX</h1>
          <p>
            An AI-powered forex prediction cockpit with live-looking market movement,
            model confidence, portfolio exposure, and an assistant built for fast trade analysis.
          </p>
          <div className="hero-actions">
            <button className="primary-action" type="button" onClick={() => navigate("home", "#dashboard")}>
              Launch Terminal
              <ChevronRight size={18} />
            </button>
            <button className="secondary-action" type="button" onClick={() => navigate("trade")}>
              Trade Desk
              <CircleDollarSign size={18} />
            </button>
            <button className="secondary-action" type="button" onClick={() => navigate("home", "#assistant")}>
              Ask AI Desk
              <Bot size={18} />
            </button>
          </div>
          <div className="trust-row" aria-label="Platform status">
            <span>
              <Lock size={15} />
              Prototype Mode
            </span>
            <span>
              <Activity size={15} />
              {markets.length} Simulated FX Streams
            </span>
            <span>
              <ShieldCheck size={15} />
              Risk Guard Active
            </span>
          </div>
        </div>

        <div className="hero-visual" aria-label="Live forex intelligence preview">
          <div className="visual-topbar">
            <span>AI Market Map</span>
            <strong>87.4%</strong>
          </div>
          <div className="hologram">
            <div className="holo-ring ring-a" />
            <div className="holo-ring ring-b" />
            <div className="holo-core">
              <BrainCircuit size={44} />
            </div>
            <span className="node node-one">EUR</span>
            <span className="node node-two">USD</span>
            <span className="node node-three">JPY</span>
            <span className="node node-four">GBP</span>
          </div>
          <div className="hero-mini-chart">
            {Array.from({ length: 32 }, (_, index) => (
              <span
                key={index}
                style={{
                  height: `${30 + Math.abs(Math.sin(index * 0.72)) * 68}%`,
                  animationDelay: `${index * 52}ms`,
                }}
              />
            ))}
          </div>
        </div>
      </section>

      <MarketTicker markets={markets} />

      <section className="dashboard-section" id="dashboard">
        <div className="section-heading">
          <div>
            <span className="eyebrow compact">AI Trading Terminal</span>
            <h2>Forex Prediction Dashboard</h2>
          </div>
          <div className="session-pill">
            <span className="status-dot" />
            New York Session
          </div>
        </div>

        <div className="dashboard-grid">
          <PairWatchlist
            markets={markets}
            selectedSymbol={selectedSymbol}
            onSelect={setSelectedSymbol}
          />

          <TradingPanel
            candles={candles}
            market={selectedMarket}
            signal={marketSignal}
            pulse={pulse}
          />

          <PredictionStack market={selectedMarket} signal={marketSignal} pulse={pulse} />

          <AnalyticsPanel market={selectedMarket} pulse={pulse} />

          <PortfolioPanel value={portfolioValue} pnl={openPnl} pulse={pulse} />

          <AssistantPanel
            markets={markets}
            selectedMarket={selectedMarket}
            signal={marketSignal}
            onPairSelect={setSelectedSymbol}
          />
        </div>
      </section>
    </main>
  );
}

function Header({ onNavigate, route }) {
  return (
    <header className="top-nav">
      <button className="brand" type="button" onClick={() => onNavigate("home", "#top")} aria-label="NeuraFX home">
        <span className="brand-mark">
          <Sparkles size={18} />
        </span>
        <span>NeuraFX</span>
      </button>
      <nav aria-label="Main navigation">
        <button type="button" onClick={() => onNavigate("home", "#dashboard")}>Terminal</button>
        <button type="button" onClick={() => onNavigate("home", "#signals")}>Signals</button>
        <button type="button" onClick={() => onNavigate("home", "#assistant")}>AI Desk</button>
        <button className={route === "trade" ? "active" : ""} type="button" onClick={() => onNavigate("trade")}>
          Trade
        </button>
      </nav>
      <button className="icon-button" aria-label="Alerts">
        <Bell size={18} />
      </button>
    </header>
  );
}

function MarketTicker({ markets }) {
  return (
    <section className="ticker-wrap" aria-label="Live market ticker">
      <div className="ticker-track">
        {[...markets, ...markets].map((market, index) => (
          <div className="ticker-item" key={`${market.symbol}-${index}`}>
            <strong>{market.symbol}</strong>
            <span>{formatPrice(market.symbol, market.price)}</span>
            <em className={market.change >= 0 ? "positive" : "negative"}>
              {market.change >= 0 ? "+" : ""}
              {market.change.toFixed(2)}%
            </em>
          </div>
        ))}
      </div>
    </section>
  );
}

function TradePage({ candles, market, markets, onPairSelect, pulse }) {
  const [side, setSide] = useState("BUY");
  const [lots, setLots] = useState("1.00");
  const [leverage, setLeverage] = useState(20);
  const [orderType, setOrderType] = useState("Market");
  const [activeHorizon, setActiveHorizon] = useState("10m");
  const [orders, setOrders] = useState([
    { id: "NF-1038", pair: "XAU/USD", side: "BUY", lots: "0.40", entry: "2421.20", target: "2428.40", status: "LIVE", time: "08:42" },
    { id: "NF-1037", pair: "EUR/USD", side: "SELL", lots: "1.20", entry: "1.08810", target: "1.08420", status: "LIVE", time: "08:35" },
    { id: "NF-1036", pair: "USD/INR", side: "BUY", lots: "0.80", entry: "83.174", target: "83.318", status: "FILLED", time: "08:19" },
  ]);

  const signal = useMemo(() => getSignal(market), [market]);
  const forecasts = useMemo(() => buildForecasts(market, signal, pulse), [market, pulse, signal]);
  const activeForecast = forecasts.find((forecast) => forecast.key === activeHorizon) ?? forecasts[0];
  const lotsValue = Math.max(Number(lots) || 0, 0);
  const pipSize = getPipSize(market.symbol, market.price);
  const bid = market.price - (market.spread * pipSize) / 2;
  const ask = market.price + (market.spread * pipSize) / 2;
  const estimatedNotional = lotsValue * 100000 * market.price;
  const estimatedMargin = estimatedNotional / leverage;
  const executionPrice = side === activeForecast.action ? activeForecast.entry : side === "BUY" ? ask : bid;
  const target = side === activeForecast.action ? activeForecast.takeProfit : side === "BUY" ? market.price + signal.targetMove : market.price - signal.targetMove;
  const stop = side === activeForecast.action ? activeForecast.stopLoss : side === "BUY" ? market.price - signal.stopMove : market.price + signal.stopMove;

  const selectHorizon = (forecast) => {
    setActiveHorizon(forecast.key);
    setSide(forecast.action);
  };

  const placeOrder = () => {
    const nextOrder = {
      id: `NF-${Math.round(1100 + Math.random() * 8999)}`,
      pair: market.symbol,
      side,
      lots: lotsValue.toFixed(2),
      entry: formatPrice(market.symbol, executionPrice),
      target: formatPrice(market.symbol, target),
      status: orderType.toUpperCase(),
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setOrders((current) => [nextOrder, ...current.slice(0, 5)]);
  };

  return (
    <section className="trade-page">
      <div className="trade-hero">
        <div>
          <span className="eyebrow compact">TRD-EXEC // SIMULATED</span>
          <h1>TRADE<br />DESK.</h1>
        </div>
        <p>
          Paper execution for forex, metals, and CFD-style symbols. Orders update the local prototype only.
        </p>
      </div>

      <div className="trade-layout">
        <section className="panel trade-ticket-panel">
          <PanelTitle icon={CircleDollarSign} label="Order Ticket" />
          <label className="field-label" htmlFor="trade-pair">Symbol</label>
          <select id="trade-pair" value={market.symbol} onChange={(event) => onPairSelect(event.target.value)}>
            {markets.map((item) => (
              <option key={item.symbol} value={item.symbol}>
                {item.symbol} - {item.category}
              </option>
            ))}
          </select>

          <div className="side-switch" aria-label="Trade side">
            {["BUY", "SELL"].map((value) => (
              <button
                className={side === value ? "active" : ""}
                key={value}
                type="button"
                onClick={() => setSide(value)}
              >
                {value}
              </button>
            ))}
          </div>

          <div className={`ticket-callout ${activeForecast.tone}`}>
            <span>{activeForecast.label} AI Call</span>
            <strong>{activeForecast.action} @ {formatPrice(market.symbol, activeForecast.entry)}</strong>
            <small>
              TP {formatPrice(market.symbol, activeForecast.takeProfit)} / SL {formatPrice(market.symbol, activeForecast.stopLoss)}
            </small>
          </div>

          <div className="ticket-grid">
            <label>
              <span>Lots</span>
              <input min="0.01" step="0.01" type="number" value={lots} onChange={(event) => setLots(event.target.value)} />
            </label>
            <label>
              <span>Type</span>
              <select value={orderType} onChange={(event) => setOrderType(event.target.value)}>
                <option>Market</option>
                <option>Limit</option>
                <option>Stop</option>
              </select>
            </label>
          </div>

          <label className="leverage-control">
            <span>Leverage {leverage}x</span>
            <input min="1" max="100" type="range" value={leverage} onChange={(event) => setLeverage(Number(event.target.value))} />
          </label>

          <div className="ticket-metrics">
            <Metric label="Bid" value={formatPrice(market.symbol, bid)} />
            <Metric label="Ask" value={formatPrice(market.symbol, ask)} />
            <Metric label="Entry" value={formatPrice(market.symbol, executionPrice)} />
            <Metric label="Margin" value={`$${Math.round(estimatedMargin).toLocaleString()}`} />
            <Metric label="Target" value={formatPrice(market.symbol, target)} />
            <Metric label="Stop" value={formatPrice(market.symbol, stop)} />
          </div>

          <button className={`execute-button ${side.toLowerCase()}`} type="button" onClick={placeOrder}>
            Place Simulated {side} Order
            <Zap size={17} />
          </button>
          <small className="trade-disclaimer">Prototype only. No broker connection, settlement, or real execution.</small>
        </section>

        <section className="panel trade-market-panel">
          <div className="trade-market-head">
            <div>
              <PanelTitle icon={BarChart3} label="Market Console" />
              <h2>{market.symbol}</h2>
              <p>{market.name}</p>
            </div>
            <div className={`signal-badge ${signal.tone}`}>
              <signal.icon size={18} />
              {signal.action}
            </div>
          </div>
          <CandlestickChart candles={candles} market={market} pulse={pulse} />
          <div className="trade-forecast-row">
            {forecasts.map((forecast) => (
              <button
                className={forecast.key === activeHorizon ? "active" : ""}
                key={forecast.key}
                type="button"
                onClick={() => selectHorizon(forecast)}
              >
                <span>{forecast.label} {forecast.action}</span>
                <strong>{formatPrice(market.symbol, forecast.predictedPrice)}</strong>
                <small>
                  {forecast.movePips >= 0 ? "+" : ""}
                  {forecast.movePips.toFixed(1)} {getMoveUnit(market)}
                </small>
              </button>
            ))}
          </div>
        </section>

        <section className="panel trade-blotter-panel">
          <PanelTitle icon={WalletCards} label="Paper Blotter" />
          <div className="blotter-summary">
            <span>Active Horizon</span>
            <strong>{activeForecast.label}</strong>
            <small>{activeForecast.confidence}% model confidence</small>
          </div>
          <div className="order-list">
            {orders.map((order) => (
              <div className="order-row" key={order.id}>
                <span>
                  <strong>{order.pair}</strong>
                  <small>{order.id} - {order.time}</small>
                </span>
                <span>
                  <b className={order.side === "BUY" ? "positive" : "negative"}>{order.side} {order.lots}</b>
                  <small>{order.status} @ {order.entry}</small>
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </section>
  );
}

function PairWatchlist({ markets, selectedSymbol, onSelect }) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [query, setQuery] = useState("");
  const normalizedQuery = query.trim().toLowerCase();
  const filteredMarkets = markets.filter((market) => {
    const matchesCategory = activeCategory === "All" || market.category === activeCategory;
    const matchesQuery =
      !normalizedQuery ||
      market.symbol.toLowerCase().includes(normalizedQuery) ||
      market.name.toLowerCase().includes(normalizedQuery) ||
      market.category.toLowerCase().includes(normalizedQuery);

    return matchesCategory && matchesQuery;
  });

  return (
    <aside className="panel watchlist-panel">
      <div className="watchlist-heading">
        <PanelTitle icon={Radar} label="Pair Radar" />
        <span>{filteredMarkets.length}/{markets.length}</span>
      </div>
      <div className="pair-search">
        <Search size={15} />
        <input
          aria-label="Search forex pairs"
          placeholder="Search pair, currency, or type..."
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </div>
      <div className="category-tabs" aria-label="Forex pair categories">
        {PAIR_CATEGORIES.map((category) => (
          <button
            className={activeCategory === category ? "active" : ""}
            key={category}
            type="button"
            onClick={() => setActiveCategory(category)}
          >
            {category === "All" ? <Globe2 size={14} /> : <SlidersHorizontal size={14} />}
            {category}
          </button>
        ))}
      </div>
      <div className="pair-list">
        {filteredMarkets.map((market) => {
          const isSelected = market.symbol === selectedSymbol;
          return (
            <button
              className={`pair-row ${isSelected ? "selected" : ""}`}
              key={market.symbol}
              type="button"
              onClick={() => onSelect(market.symbol)}
            >
              <span>
                <strong>
                  {market.symbol}
                  <em>{market.category}</em>
                </strong>
                <small>{market.name}</small>
              </span>
              <span className="pair-metrics">
                <b>{formatPrice(market.symbol, market.price)}</b>
                <em className={market.change >= 0 ? "positive" : "negative"}>
                  {market.change >= 0 ? "+" : ""}
                  {market.change.toFixed(2)}%
                </em>
              </span>
            </button>
          );
        })}
        {filteredMarkets.length === 0 && (
          <div className="empty-state">
            <strong>No pairs found</strong>
            <small>Try a currency code like USD, JPY, INR, or ZAR.</small>
          </div>
        )}
      </div>
    </aside>
  );
}

function TradingPanel({ candles, market, signal, pulse }) {
  const target = signal.action === "BUY" ? market.price + signal.targetMove : market.price - signal.targetMove;
  const stop = signal.action === "BUY" ? market.price - signal.stopMove : market.price + signal.stopMove;

  return (
    <section className="panel trading-panel">
      <div className="chart-header">
        <div>
          <PanelTitle icon={LineChart} label="Execution Chart" />
          <h3>{market.symbol}</h3>
          <p>{market.name}</p>
        </div>
        <div className={`signal-badge ${signal.tone}`}>
          <signal.icon size={18} />
          {signal.action}
        </div>
      </div>

      <CandlestickChart candles={candles} market={market} pulse={pulse} />

      <div className="trade-strip">
        <Metric label="Price" value={formatPrice(market.symbol, market.price)} />
        <Metric label="Spread" value={`${market.spread.toFixed(1)} pip`} />
        <Metric label="Target" value={formatPrice(market.symbol, target)} />
        <Metric label="Stop" value={formatPrice(market.symbol, stop)} />
      </div>
    </section>
  );
}

function CandlestickChart({ candles, market, pulse }) {
  const width = 780;
  const height = 360;
  const padding = 28;
  const candleWidth = 9;
  const min = Math.min(...candles.map((item) => item.low));
  const max = Math.max(...candles.map((item) => item.high));
  const range = max - min || 1;
  const y = (value) => height - padding - ((value - min) / range) * (height - padding * 2);
  const step = (width - padding * 2) / candles.length;
  const path = candles
    .map((item, index) => `${index === 0 ? "M" : "L"} ${padding + index * step + step / 2} ${y(item.close)}`)
    .join(" ");

  return (
    <div className="chart-shell">
      <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label={`${market.symbol} animated candlestick chart`}>
        <defs>
          <linearGradient id="areaGlow" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#45f6a6" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#45f6a6" stopOpacity="0" />
          </linearGradient>
          <filter id="softGlow">
            <feGaussianBlur stdDeviation="3.4" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {Array.from({ length: 7 }, (_, index) => {
          const axisY = padding + index * ((height - padding * 2) / 6);
          return <line className="grid-line" key={index} x1={padding} x2={width - padding} y1={axisY} y2={axisY} />;
        })}

        <path
          d={`${path} L ${width - padding} ${height - padding} L ${padding} ${height - padding} Z`}
          fill="url(#areaGlow)"
        />
        <path className="price-path" d={path} filter="url(#softGlow)" />

        {candles.map((item, index) => {
          const x = padding + index * step + step / 2;
          const isUp = item.close >= item.open;
          const top = y(Math.max(item.open, item.close));
          const bodyHeight = Math.max(4, Math.abs(y(item.open) - y(item.close)));

          return (
            <g key={`${index}-${pulse}`} className="candle">
              <line
                className={isUp ? "wick up" : "wick down"}
                x1={x}
                x2={x}
                y1={y(item.high)}
                y2={y(item.low)}
              />
              <rect
                className={isUp ? "body up" : "body down"}
                x={x - candleWidth / 2}
                y={top}
                width={candleWidth}
                height={bodyHeight}
                rx="2"
              />
            </g>
          );
        })}

        <line className="live-price-line" x1={padding} x2={width - padding} y1={y(market.price)} y2={y(market.price)} />
        <circle className="live-dot" cx={width - padding} cy={y(market.price)} r="5" />
      </svg>
    </div>
  );
}

function PredictionStack({ market, signal, pulse }) {
  const [activeHorizon, setActiveHorizon] = useState("10m");
  const forecasts = useMemo(() => buildForecasts(market, signal, pulse), [market, pulse, signal]);
  const activeForecast = forecasts.find((forecast) => forecast.key === activeHorizon) ?? forecasts[0];
  const predictionCards = [
    {
      label: "Ensemble Signal",
      value: activeForecast.action,
      meta: `${activeForecast.confluence}% confluence across 5 model votes`,
      icon: activeForecast.action === "BUY" ? TrendingUp : TrendingDown,
      tone: activeForecast.tone,
    },
    {
      label: "AI Regime",
      value: market.model,
      meta: market.sentiment >= 56 ? "Momentum favored" : "Mean reversion favored",
      icon: BrainCircuit,
      tone: "neutral",
    },
    {
      label: "Model Edge",
      value: `${activeForecast.modelEdge}%`,
      meta: `${market.liquidity} liquidity / $${market.volume} turnover`,
      icon: Gauge,
      tone: "gold",
    },
  ];

  return (
    <section className="panel prediction-panel" id="signals">
      <PanelTitle icon={Target} label="AI Predictions" />
      <div className="horizon-switch" aria-label="Prediction horizon">
        {forecasts.map((forecast) => (
          <button
            className={forecast.key === activeHorizon ? "active" : ""}
            key={forecast.key}
            type="button"
            onClick={() => setActiveHorizon(forecast.key)}
          >
            <Clock3 size={14} />
            <span>{forecast.label}</span>
          </button>
        ))}
      </div>
      <div className={`forecast-card ${activeForecast.tone}`}>
        <div>
          <span>{activeForecast.label} Trade Decision</span>
          <strong>{activeForecast.action} @ {formatPrice(market.symbol, activeForecast.entry)}</strong>
          <small>
            Predicted {formatPrice(market.symbol, activeForecast.predictedPrice)} / Range {formatPrice(market.symbol, activeForecast.low)} - {formatPrice(market.symbol, activeForecast.high)}
          </small>
        </div>
        <div className="forecast-move">
          {activeForecast.action === "BUY" ? <ArrowUpRight size={20} /> : <ArrowDownRight size={20} />}
          <b>
            {activeForecast.movePips >= 0 ? "+" : ""}
            {activeForecast.movePips.toFixed(1)} {getMoveUnit(market)}
          </b>
          <small>{activeForecast.confidence}% confidence</small>
        </div>
      </div>
      <div className="decision-details">
        <Metric label="Take Profit" value={formatPrice(market.symbol, activeForecast.takeProfit)} />
        <Metric label="Stop Loss" value={formatPrice(market.symbol, activeForecast.stopLoss)} />
        <Metric label="R:R" value={`${activeForecast.riskReward.toFixed(2)}x`} />
        <Metric label="Thesis" value={activeForecast.thesis} />
      </div>
      <div className="forecast-grid">
        {forecasts.map((forecast) => (
          <button
            className={forecast.key === activeHorizon ? "active" : ""}
            key={forecast.key}
            type="button"
            onClick={() => setActiveHorizon(forecast.key)}
          >
            <span>{forecast.label} {forecast.action}</span>
            <strong>{formatPrice(market.symbol, forecast.predictedPrice)}</strong>
            <small>{forecast.confidence}% conf</small>
          </button>
        ))}
      </div>
      <div className="prediction-list">
        {predictionCards.map((item, index) => (
          <div className={`prediction-card ${item.tone}`} key={item.label} style={{ animationDelay: `${index * 90}ms` }}>
            <div className="prediction-icon">
              <item.icon size={20} />
            </div>
            <div>
              <span>{item.label}</span>
              <strong>{item.value}</strong>
              <small>{item.meta}</small>
            </div>
          </div>
        ))}
      </div>
      <div className="insight-box">
        <div className="insight-header">
          <Sparkles size={16} />
          AI Insight
        </div>
        <p>{INSIGHTS[pulse % INSIGHTS.length]}</p>
      </div>
    </section>
  );
}

function AnalyticsPanel({ market, pulse }) {
  const volatility = Math.round(44 + Math.abs(Math.sin(pulse / 2)) * 34);
  const sentimentLabel = market.sentiment >= 56 ? "Bullish" : market.sentiment >= 45 ? "Mixed" : "Bearish";

  return (
    <section className="panel analytics-panel">
      <PanelTitle icon={Gauge} label="Market Analytics" />
      <div className="gauge-wrap">
        <div className="gauge" style={{ "--score": `${market.sentiment * 1.8}deg` }}>
          <span>{Math.round(market.sentiment)}</span>
        </div>
        <div>
          <strong>{sentimentLabel} Sentiment</strong>
          <p>Derived from simulated order flow, news tone, and volatility pressure.</p>
        </div>
      </div>
      <div className="analytics-bars">
        <Bar label="Momentum" value={Math.round(market.sentiment)} />
        <Bar label="Volatility" value={volatility} tone="warn" />
        <Bar label="Risk Quality" value={Math.round(market.confidence - 8)} tone="cool" />
      </div>
    </section>
  );
}

function PortfolioPanel({ value, pnl, pulse }) {
  return (
    <section className="panel portfolio-panel">
      <PanelTitle icon={WalletCards} label="Simulated Portfolio" />
      <div className="portfolio-balance">
        <span>Total Equity</span>
        <strong>${value.toLocaleString()}</strong>
        <em className={pnl >= 0 ? "positive" : "negative"}>
          {pnl >= 0 ? "+" : ""}
          ${pnl.toLocaleString()} open P/L
        </em>
      </div>
      <div className="positions">
        {PORTFOLIO.map((item, index) => {
          const livePnl = item.pnl + Math.round(Math.sin((pulse + index) / 2) * 44);
          return (
            <div className="position-row" key={item.pair}>
              <span>
                <strong>{item.pair}</strong>
                <small>
                  {item.side} - {item.lots} lots
                </small>
              </span>
              <span>
                <b className={livePnl >= 0 ? "positive" : "negative"}>
                  {livePnl >= 0 ? "+" : ""}
                  ${livePnl}
                </b>
                <small>{item.risk} risk</small>
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function AssistantPanel({ markets, selectedMarket, signal, onPairSelect }) {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "EUR/USD is showing a controlled long setup. Momentum is constructive, but keep risk below 0.8% until volatility expands.",
    },
  ]);
  const [draft, setDraft] = useState("");
  const messagesRef = useRef(null);

  useEffect(() => {
    messagesRef.current?.scrollTo({ top: messagesRef.current.scrollHeight, behavior: "smooth" });
  }, [messages]);

  const submitMessage = (text) => {
    const clean = text.trim();
    if (!clean) return;
    const requestedPair = markets.find((market) => clean.toUpperCase().includes(market.symbol));

    if (requestedPair) {
      onPairSelect(requestedPair.symbol);
    }

    const responseMarket = requestedPair ?? selectedMarket;
    const responseSignal = requestedPair ? getSignal(requestedPair) : signal;
    const response = buildAssistantResponse(clean, responseMarket, responseSignal);
    setMessages((current) => [
      ...current,
      { role: "user", text: clean },
      { role: "assistant", text: response },
    ]);
    setDraft("");
  };

  return (
    <section className="panel assistant-panel" id="assistant">
      <PanelTitle icon={MessageSquareText} label="AI Trading Assistant" />
      <div className="messages" ref={messagesRef}>
        {messages.map((message, index) => (
          <div className={`message ${message.role}`} key={`${message.role}-${index}`}>
            {message.role === "assistant" && <Bot size={15} />}
            <p>{message.text}</p>
          </div>
        ))}
      </div>
      <div className="prompt-row">
        {["10m forecast", "Show risk plan", "Scan USD/INR"].map((prompt) => (
          <button key={prompt} type="button" onClick={() => submitMessage(prompt)}>
            {prompt}
          </button>
        ))}
      </div>
      <form
        className="chat-form"
        onSubmit={(event) => {
          event.preventDefault();
          submitMessage(draft);
        }}
      >
        <input
          aria-label="Ask the AI trading assistant"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder="Ask about risk, entries, or pair strength..."
        />
        <button className="icon-button send-button" type="submit" aria-label="Send message">
          <Send size={17} />
        </button>
      </form>
    </section>
  );
}

function buildAssistantResponse(prompt, market, signal) {
  const lower = prompt.toLowerCase();
  const direction = signal.action === "BUY" ? "upside continuation" : "downside follow-through";
  const forecasts = buildForecasts(market, signal, 0);

  if (
    lower.includes("forecast") ||
    lower.includes("predict") ||
    lower.includes("10") ||
    lower.includes("1h") ||
    lower.includes("2h") ||
    lower.includes("hour")
  ) {
    return `${market.symbol} forecast: 10m ${formatPrice(market.symbol, forecasts[0].predictedPrice)}, 1h ${formatPrice(
      market.symbol,
      forecasts[1].predictedPrice,
    )}, 2h ${formatPrice(market.symbol, forecasts[2].predictedPrice)}. Current simulated bias is ${signal.action}.`;
  }

  if (lower.includes("risk")) {
    return `For ${market.symbol}, the simulated risk plan keeps exposure near 0.6%-0.8%, waits for spread stability below ${market.spread.toFixed(
      1,
    )} pip, and exits if price invalidates the ${signal.title.toLowerCase()}.`;
  }

  if (lower.includes("why") || lower.includes("signal")) {
    return `${market.symbol} is leaning ${signal.action} because model confidence is ${Math.round(
      market.confidence,
    )}% and sentiment is ${Math.round(market.sentiment)}. The engine is favoring ${direction} over a flat scalp.`;
  }

  if (PAIR_SYMBOLS.some((symbol) => lower.includes(symbol.toLowerCase()))) {
    return `${market.symbol} scan loaded. It is tagged as ${market.category.toLowerCase()} flow, with ${Math.round(
      market.sentiment,
    )} sentiment and a ${signal.action} model bias across the selected forecast horizon.`;
  }

  return `I would treat ${market.symbol} as a ${signal.action} watchlist candidate. Confidence is ${Math.round(
    market.confidence,
  )}%, so the cleanest prototype entry is after a pullback and renewed candle strength.`;
}

function Bar({ label, value, tone = "green" }) {
  return (
    <div className="bar-row">
      <span>{label}</span>
      <div className="bar-track">
        <i className={tone} style={{ width: `${value}%` }} />
      </div>
      <b>{value}%</b>
    </div>
  );
}

function Metric({ label, value }) {
  return (
    <div className="metric">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

function PanelTitle({ icon: Icon, label }) {
  return (
    <div className="panel-title">
      <Icon size={17} />
      <span>{label}</span>
    </div>
  );
}

export default App;
