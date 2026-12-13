export const SAMPLE = [
  { s: "RELIANCE", p: 1336.7, pct: 0.07 },
  { s: "TCS", p: 2542.0, pct: 1.68 },
  { s: "HDFCBANK", p: 865.55, pct: 0.41 },
  { s: "INFY", p: 1159.9, pct: 0.7 },
  { s: "LT", p: 4120.4, pct: -0.23 },
];/* sample data (no backend call) */

export const START = SAMPLE.map((q) => ({
  ...q,
  prev: q.p / (1 + q.pct / 100),
  dir: 0,
  n: 0,
}));

// 5 orders → 4 holdings (HDFCBANK: 2 bought, 1 sold, 1 left)
export const ORDERS = [
  { 
    s: "TATASTEEL", 
    t: "BUY", 
    q: 3, 
    p: "160.80" 
  },
  { 
    s: "HDFCBANK", 
    t: "SELL", 
    q: 1, 
    p: "866.25" 
  },
  { 
    s: "ITC", 
    t: "BUY", 
    q: 1, 
    p: "301.90" 
  },
  { 
    s: "WIPRO", 
    t: "BUY", 
    q: 2, 
    p: "195.20" 
  },
  { 
    s: "HDFCBANK", 
    t: "BUY", 
    q: 2, 
    p: "865.90" 
  },
];

export const HOLD = [
  { 
    s: "ITC", 
    q: 1, 
    l: "302.15", 
    pl: "+0.25" 
  },
  { 
    s: "WIPRO", 
    q: 2, 
    l: "195.49", 
    pl: "+0.58" 
  },
  { 
    s: "TATASTEEL", 
    q: 3, 
    l: "161.90", 
    pl: "+3.30" 
  },
  { 
    s: "HDFCBANK", 
    q: 1, 
    l: "865.55", 
    pl: "−0.35" 
  },
];

// donut slices: [length out of 100, colour]
export const RING = [
  [38, "#3ecf5e"],
  [24, "#1e8f3a"],
  [16, "#ef4b5f"],
  [22, "#7be08f"],
];

export const fmt = (n) =>
  n.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export function isMarketOpen() {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Kolkata",
      weekday: "short",
      hour: "numeric",
      minute: "numeric",
      hour12: false,
    })
      .formatToParts(new Date())
      .map((x) => [x.type, x.value])
  );
  const mins = (Number(parts.hour) % 24) * 60 + Number(parts.minute);
  return !["Sat", "Sun"].includes(parts.weekday) && mins >= 555 && mins <= 930;
}