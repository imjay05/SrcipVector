<div align="center">

# ScripVector

**Stock Trading Platform**

Practice trading 80+ NSE stocks at live prices with a virtual wallet, track holdings and P&L, and compare stocks side by side. No real money involved.

![Java](https://img.shields.io/badge/Java-21-orange?logo=openjdk)
![Spring Boot](https://img.shields.io/badge/Spring_Boot-4.1-6DB33F?logo=springboot&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?logo=mongodb&logoColor=white)
![Chart.js](https://img.shields.io/badge/Chart.js-4-FF6384?logo=chartdotjs&logoColor=white)
![Razorpay](https://img.shields.io/badge/Razorpay-Test_Mode-0C2451?logo=razorpay&logoColor=white)

[Screenshots](#screenshots) · [API Reference](#api-reference) · [Architecture](#system-architecture)

</div>

---

## Why This Project Exists

Most people who want to learn the stock market start with real money, and that is an expensive way to make beginner mistakes. Existing simulators are either too basic or not built around Indian markets.

ScripVector gives a safe place to practice:

- **Watch** 80+ NSE stocks with live prices.
- **Trade** with a virtual wallet, topped up through Razorpay in test mode.
- **Learn** from your holdings, profit and loss, and a multi-stock comparison chart.

This is not a CRUD demo. It had to solve real engineering problems: money correctness under concurrent requests, payment verification, rate-limited third-party market data, and trading-hour rules.

## Screenshots

### Landing Page

![Landing page hero](screenshot/landing-page/hero.png)

### Sign up and Login

| Sign up | Login |
| :---: | :---: |
| ![Sign up page](screenshot/landing-page/signup.png) | ![Login page](screenshot/landing-page/login.png) |

## Engineering Highlights

(The parts of this build that actually required design decisions, not boilerplate.)

- **Money stored as integer paise** — wallet balance, invested amount and payments are all `long` paise values, so there are no floating-point rounding errors in anything that touches balances. Conversion to rupees happens only at the DTO boundary.
- **Atomic wallet debit** — buying runs a single conditional MongoDB update (`balance >= amount` then `$inc`), so two simultaneous orders can never overdraw a wallet. A per-user `ReentrantLock` serialises each user's trades on top of that, and the debit is refunded automatically if the holding update fails (`TradeService.java`).
- **Server-decided prices** — the client only sends symbol, quantity and BUY/SELL. The execution price always comes from the server's own quote, so it cannot be tampered with from the browser.
- **Verified payments, credited once** — Razorpay orders are created on the server, and the checkout signature is verified with the key secret before any money is credited. Payments are idempotent (an already `PAID` order is never credited twice) and every payment is checked against the logged-in user.
- **Proportional cost basis on sell** — selling part of a position releases invested cost in proportion to the shares sold, so average cost and P&L stay correct after partial exits. A unique `(userId, symbol)` index keeps one holding per stock.
- **Parallel history fetch with caching** — the compare feature fetches up to 5 stocks from Yahoo Finance at once using Java 21 virtual threads, caches each series for 5 minutes, skips holiday gaps, and returns the top and lowest performer.
- **Market-hours enforcement** — orders are only accepted Monday to Friday, 9:15 AM to 3:30 PM IST, checked on the server. The UI mirrors this with a live Market Open / Closed indicator and a disabled order button.
- **Stateless JWT security** — a single interceptor protects every `/api/**` route except signup and login. Passwords are hashed with BCrypt (cost 12), and CORS is limited to an explicit origin list.
- **Consistent error contract** — one global exception handler returns `{ "message": "..." }` for validation, duplicate-key, business and unexpected errors, so the frontend shows clean messages without special cases.

## Features

### Core

- **Live Watchlist** — 80+ NSE stocks with price, day change and search; prices refresh automatically every few seconds
- **Buy and Sell** — order window with BUY / SELL tabs, a Max button, and live checks on wallet balance and shares owned
- **Holdings and P&L** — average cost, LTP, current value, P&L, net change and day change per stock, plus totals
- **Portfolio Charts** — doughnut allocation chart (green slices profit, red slices loss) and a bar chart of current values
- **Stock Comparison** — pick 2 to 5 stocks and view the last 10 trading days as Performance %, Closing price or Opening price, with a daily open / close table
- **Wallet and Funds** — add money through Razorpay checkout (test mode) with quick-amount chips
- **Order History** — every buy and sell saved with time, price and amount

### Platform

- Responsive dashboard for laptops, tablets and phones (the watchlist becomes its own page on small screens)
- Animated landing page with About and Contact sections (Formspree contact form with a spam honeypot)
- Protected and public-only routes, with automatic logout when a token expires
- Honest data labelling: prices come from Yahoo Finance and can run slightly behind the exchange

## Tech Stack

**Backend**

| Layer | Technology |
| --- | --- |
| Language | Java 21 (virtual threads enabled) |
| Framework | Spring Boot 4.1 (Spring MVC) |
| Database | MongoDB (Spring Data MongoDB) |
| Auth | JWT (jjwt 0.12) + BCrypt (cost 12) |
| Payments | Razorpay Java SDK (test mode) |
| Market Data | Yahoo Finance chart API via `RestClient` |
| Validation | Jakarta Bean Validation |
| Build | Maven |

**Frontend**

| Layer | Technology |
| --- | --- |
| Framework | React 19 |
| Build Tool | Vite 8 |
| Routing | React Router DOM 7 |
| State | React Context (Auth, Market, Order Window) |
| HTTP | Axios (JWT interceptor + 401 auto-logout) |
| Charts | Chart.js + react-chartjs-2 |
| UI | Material UI (icons, tooltips) + custom CSS |
| Contact Form | Formspree |

## System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                      CLIENT (React + Vite)                      │
│   Landing · Login · Signup · Dashboard (Watchlist, Orders,      │
│   Holdings, Compare, Funds)                                     │
│   AuthContext · MarketContext (5s polling) · Axios + JWT        │
└──────────────────────────────┬──────────────────────────────────┘
                               │ HTTPS / REST (JSON)
┌──────────────────────────────▼──────────────────────────────────┐
│                  SERVER (Spring Boot, Java 21)                  │
│        JwtInterceptor · CORS allow-list · GlobalExceptionHandler│
│  /auth   /market   /orders   /holdings   /payment               │
│  AuthService · MarketService · CompareService · TradeService    │
│  WalletService · PaymentService · MarketHours                   │
└───────────────┬───────────────────────────┬─────────────────────┘
                │                           │
        ┌───────▼────────┐        ┌─────────▼──────────┐
        │    MongoDB     │        │  External services │
        │ users · orders │        │  Yahoo Finance     │
        │ holdings ·     │        │  Razorpay          │
        │ payments       │        └────────────────────┘
        └────────────────┘
```

### Order Execution Flow

```
POST /api/orders { symbol, qty, mode }
   │
   ▼
Market open? (Mon-Fri, 9:15-15:30 IST) ──no──▶ 400 "Market is closed"
   │ yes
   ▼
Server fetches tradable price  (client price is never trusted)
   │
   ▼
Acquire per-user lock
   │
   ├─ BUY  → atomic wallet debit (balance >= amount)
   │          ├─ not enough funds → 400
   │          └─ create / update holding  (refund wallet if this fails)
   │
   └─ SELL → check shares owned → release proportional cost
              → update / delete holding → credit wallet
   │
   ▼
Save order → return order + new wallet balance
   │
   ▼
UI refreshes wallet, holdings and orders ("sv:trade" event)
```

### Payment Flow

```
Funds page → POST /api/payment/create-order { amount }
   │            server creates Razorpay order, stores Payment (CREATED)
   ▼
Razorpay Checkout (browser) → returns order_id, payment_id, signature
   │
   ▼
POST /api/payment/verify
   ├─ order belongs to this user?        (else 403)
   ├─ already PAID?                      → return user, no double credit
   ├─ signature valid?                   (else mark FAILED, 400)
   └─ mark PAID → credit wallet → return updated user
```

## Database Design

```
User {
  id, name, email (unique), passwordHash,
  walletBalancePaise, createdAt
}

Holding {                       // unique index: (userId, symbol)
  id, userId, symbol, qty, investedPaise
}

TradeOrder {
  id, userId (indexed), symbol, qty, price, mode (BUY | SELL), createdAt
}

Payment {
  id, userId, razorpayOrderId (unique), razorpayPaymentId,
  amountPaise, status (CREATED | PAID | FAILED), createdAt
}
```

## API Reference

All routes except signup and login require `Authorization: Bearer <token>`.

### Auth — `/api/auth`

| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| POST | `/signup` | ✗ | Create account, receive token |
| POST | `/login` | ✗ | Login, receive token |
| GET | `/me` | ✓ | Current user and wallet balance |

### Market — `/api/market`

| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| GET | `/stocks` | ✓ | All watchlist stocks with live quotes |
| GET | `/stocks/{symbol}` | ✓ | Single stock quote |
| GET | `/status` | ✓ | Whether the market is open right now |
| GET | `/compare?symbols=A,B,C` | ✓ | Last 10 trading days for 2 to 5 stocks, plus top and lowest performer |

### Trading — `/api`

| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| POST | `/orders` | ✓ | Place a BUY or SELL order (`symbol`, `qty`, `mode`) |
| GET | `/orders` | ✓ | Order history, newest first |
| GET | `/holdings` | ✓ | Holdings with average cost, LTP, P&L and day change |

### Payment — `/api/payment`

| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| POST | `/create-order` | ✓ | Create a Razorpay order (₹1 to ₹5,00,000) |
| POST | `/verify` | ✓ | Verify payment signature and credit wallet |

## Performance Decisions

| Concern | Approach |
| --- | --- |
| Slow history API calls | Parallel fetch on virtual threads, one per stock |
| Repeated history requests | 5-minute in-memory cache per symbol |
| Price polling load | Backend refreshes quotes on a schedule; the UI polls the backend, not Yahoo |
| Holiday gaps in data | Null open / close points are skipped before computing the series |
| Concurrent orders | Per-user lock plus atomic conditional wallet update |

## Security

| Concern | Mitigation |
| --- | --- |
| Password storage | BCrypt, 12 rounds |
| Authentication | JWT (HS256), 2-hour expiry, verified on every protected route |
| Authorization | Every holding, order and payment query is scoped to the token's user id |
| Price tampering | Execution price decided by the server only |
| Payment fraud | Server-side Razorpay signature verification, one credit per order |
| Input validation | Bean Validation on every request body (quantity limits, BUY / SELL pattern, email format) |
| CORS | Explicit origin allow-list, no wildcard |
| Error handling | Generic message for unexpected errors; full details only in server logs |
| Spam | Honeypot field on the contact form |

## Getting Started

### Prerequisites

- Java 21 and Maven 3.9+
- Node.js 20.19+ (or 22.12+) and npm
- MongoDB (Atlas free tier works)
- Razorpay account (test keys)
- Formspree form URL (optional, only for the contact form)

### Backend

```bash
cd backend
cp .env.example .env     # fill in your values
mvn spring-boot:run      # → http://localhost:3002
```

### Frontend

```bash
cd frontend
npm install
cp .env.example .env
npm run dev              # → http://localhost:5173
```

### Environment Variables

**Backend (`backend/.env`)**

| Variable | Description |
| --- | --- |
| `MONGO_URL` | MongoDB connection string |
| `JWT_SECRET` | Signing secret, at least 32 characters |
| `RAZORPAY_KEY_ID` | Razorpay test key id |
| `RAZORPAY_KEY_SECRET` | Razorpay test key secret |
| `PORT` | Optional, defaults to `3002` |

**Frontend (`frontend/.env`)**

| Variable | Description |
| --- | --- |
| `VITE_API_URL` | Backend base URL, defaults to `http://localhost:3002/api` |
| `VITE_FORMSPREE_URL` | Formspree endpoint for the contact form |
| `VITE_CONTACT_EMAIL` | Email used by the "Write email" button |

> Add your frontend URL to `app.cors.origins` in `application.properties` before deploying.

## Project Structure

```
scripvector/
├── backend/
│   └── src/main/java/com/scripvector/backend/
│       ├── auth/            # JwtService, JwtInterceptor
│       ├── config/          # WebConfig (interceptor + CORS)
│       ├── controller/      # Auth, Market, Trade, Payment
│       ├── dto/             # Request / response records
│       ├── exception/       # ApiException, GlobalExceptionHandler
│       ├── model/           # User, Holding, TradeOrder, Payment
│       ├── repository/      # Mongo repositories
│       └── service/         # Auth, Market, Compare, Trade, Wallet, Payment, MarketHours
│
├── frontend/
│   └── src/
│       ├── api/             # Axios instance + JWT interceptor
│       ├── components/      # Dashboard, WatchList, OrderWindow, Holdings, Compare*, Funds ...
│       ├── context/         # Auth, Market, OrderWindow providers
│       ├── hooks/           # useHoldings, useCompare, useMediaQuery
│       ├── landing/         # Landing page (Hero, About, Contact, Footer, nav)
│       ├── pages/           # Login, Signup
│       └── utils/           # INR formatter, compare helpers
│
└── screenshot/
    └── landing-page/        # hero.png, signup.png, login.png
```

## Roadmap

- [ ] Limit and stop-loss orders
- [ ] Portfolio value history chart over time
- [ ] Leaderboard between users
- [ ] Live price streaming over WebSocket instead of polling
- [ ] Unit and integration tests for trade and payment flows

## Disclaimer

ScripVector is a learning project. No real money is involved and nothing here is investment advice. Prices come from Yahoo Finance and may run behind the exchange. ScripVector is not affiliated with NSE, Yahoo Finance or Razorpay.

## Author

**Your Name** — City, India
GitHub [@your-username](https://github.com/imjay05) · LinkedIn · your-email@example.com

## Acknowledgements

[Spring Boot](https://spring.io/projects/spring-boot) · [React](https://react.dev) · [Chart.js](https://www.chartjs.org) · [Razorpay](https://razorpay.com) · [Yahoo Finance](https://finance.yahoo.com) · [MongoDB](https://www.mongodb.com) · [Formspree](https://formspree.io)

---

<div align="center">

**ScripVector** — practice the Indian market without risking a rupee.

</div>
