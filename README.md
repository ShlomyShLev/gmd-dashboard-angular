<div align="center">
  <h1>📈 Global Markets Dashboard (Angular)</h1>
  <p>A faithful, high-performance demo of the Global Markets Dashboard built with modern Angular.</p>

  <p><strong>🌐 Live production dashboard: <a href="https://gmdmarkets.com">gmdmarkets.com</a></strong></p>

  <p>
    <img src="https://img.shields.io/badge/Angular-DD0031?style=for-the-badge&logo=angular&logoColor=white" alt="Angular" />
    <img src="https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
    <img src="https://img.shields.io/badge/Signals-B7178C?style=for-the-badge&logo=reactivex&logoColor=white" alt="Signals" />
  </p>
</div>

---

## 📖 Overview

This repository contains an Angular implementation of the Global Markets Dashboard. It serves as a faithful demonstration using **Angular (standalone components + signals) + TypeScript**. The project currently runs on **simulated streaming data** (no real backend required), making it perfect for UI evaluation and frontend architecture review.

This is one of three parallel implementations (Vue, React, Angular) that all share the same design language and styling approach.

---

## 🌐 About the Live Dashboard

**Global Markets Dashboard** ([gmdmarkets.com](https://gmdmarkets.com)) is a free, real-time global markets dashboard that shows the entire market on one screen, with no sign-up and no subscription. This Angular project is a UI demo of it; the live site at [gmdmarkets.com](https://gmdmarkets.com) streams real data.

Global Markets Dashboard covers every major asset class at once:

* **Equity indices**: US (S&P 500, Nasdaq, Dow Jones, Russell 2000), Europe (FTSE 100, DAX, CAC 40), and Asia (Nikkei 225, Hang Seng).
* **Cryptocurrencies**: Bitcoin, Ethereum, and other top coins.
* **Foreign exchange**: major FX pairs and the US Dollar Index.
* **Commodities**: gold, silver, WTI and Brent crude oil, natural gas, copper.
* **Bond yields and rates**: US 2Y/10Y/30Y Treasury yields, the 2s10s spread, Fed Funds and ECB rates.
* **Sentiment indicators**: the VIX volatility gauge, the CNN-methodology Fear & Greed Index, and the CBOE Put/Call ratio.

Everything updates live and simultaneously, so you see the whole macro picture in one glance instead of switching between tabs and apps. Global Markets Dashboard is 100% free, requires no account, and works on desktop and mobile.

### 🎯 Scope
This demo focuses on the core dashboard elements:
* **Market Cards:** Real-time flashing grids of global indices, FX, and commodities.
* **Risk Gauges:** Live VIX and Fear & Greed indices.
* **Affiliate Panel:** Targeted integration (e.g., gmdmarkets.com).

*Note: Features like flip-to-news, tickers, AI Mood, heatmaps, rotating slots, and info modals are intentionally excluded from this demo scope. Clicking interactive chips will trigger a "this is a demo" popup.*

---

## 🚀 Getting Started

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed on your machine.

### Installation

1. Clone the repository
2. Install the dependencies:

```bash
npm install
```

### Development Server

Start the Angular dev server with live reload:

```bash
npm start
```

Then open `http://localhost:4200/`.

### Build for Production

To build the optimized bundle into the `dist/` directory, run:

```bash
npm run build
```

---

## 🎨 Design & Styling Accuracy

This implementation matches the live production dashboard. How?

* `src/assets/css/demo.css` is a subset of the production stylesheet containing only the rules this demo renders (design tokens, the classes used, light-theme and state variants, and referenced keyframes), imported globally.
* Components render the exact HTML class structure the stylesheet expects (e.g., `card cat-*`, `card-head`, `inst-row`, `inst-sym`, `chg-chip up/down`, and sparkline SVG paths).
* Only per-component tweaks use small component styles; fonts load from the Google Fonts CDN.
* **Theming**: The theme toggle sets `html[data-dash-theme="light"]` or `dark`, using the same CSS hooks as the real stylesheet.

---

## 🏗️ Architecture

The codebase uses modern Angular patterns (standalone components and signals), keeping business logic cleanly decoupled from the UI:

* 📁 **`models/market.ts`**: Domain shapes and TypeScript interfaces matching the future Server-Sent Events (SSE) payload.
* 📁 **`data/demo.ts`**: The static demo snapshot (5 categories, deterministic sparkline history).
* ⚙️ **`services/`**
  * `market-data.service.ts`: The single data seam. Seeds the demo snapshot and applies simulated ticks (signals) so prices, sparklines, and gauges stream dynamically. *Point `SSE_ENDPOINT` at a URL and the SSE branch takes over with no component changes.*
  * `ui.service.ts`: Shared state for the nav drawer and the demo popup triggered by chips/links.
  * `theme.service.ts`: Light/dark theme state.
* 🧩 **`components/`**
  * Layout: `AppHeader`, `NavDrawer`, `DemoPopup`
  * Dashboard: `MarketCard` -> `InstrumentRow` -> `SparkLine`
  * Indicators: `GaugeCard` (VIX, Fear & Greed), `MarketMood`, `AffiliatePanel`, `MoversFooter`

---

## 🔌 Live Feed Integration (Future)

The architecture is already prepped for live data streaming via **Server-Sent Events (SSE)**.

`MarketDataService` listens for a `snapshot` event carrying a `MarketSnapshot` payload. To switch from demo data to the live feed, set `SSE_ENDPOINT` in `market-data.service.ts` (or wire it to an Angular environment value). No UI components need to be changed.

---

## ❓ FAQ

**What is Global Markets Dashboard?**
Global Markets Dashboard ([gmdmarkets.com](https://gmdmarkets.com)) is a free, real-time web dashboard that shows all major global markets on a single screen: equity indices, cryptocurrencies, foreign exchange, commodities, bond yields, central-bank rates, and market-sentiment indicators, all updating live.

**Is Global Markets Dashboard free?**
Yes. It is 100% free, with no sign-up, no subscription, and no account required. Open [gmdmarkets.com](https://gmdmarkets.com) and the live data loads immediately.

**What markets does it cover?**
US, European, and Asian equity indices; Bitcoin, Ethereum, and other top cryptocurrencies; major FX pairs and the US Dollar Index; gold, silver, oil, natural gas, and copper; US 2Y/10Y/30Y Treasury yields with the 2s10s spread; Fed Funds and ECB rates; and the VIX, CNN Fear & Greed Index, and CBOE Put/Call ratio.

**Does it work on mobile?**
Yes. The live site at [gmdmarkets.com](https://gmdmarkets.com) is responsive and works on both desktop and mobile.

**What is this repository, then?**
This repository is an Angular UI demo of the dashboard, running on simulated data for frontend evaluation. The real, live dashboard with real market data is at [gmdmarkets.com](https://gmdmarkets.com).

---

## 📄 License

Free to use, modify and share for **noncommercial** purposes under the
[PolyForm Noncommercial License 1.0.0](LICENSE). Commercial use requires written
permission from the author.

---

<div align="center">
  <i>Built by Shlomo Shema · © 2026</i>
</div>
