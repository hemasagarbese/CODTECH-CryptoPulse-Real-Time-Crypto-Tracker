# ₿ CryptoPulse – Real-Time Crypto Tracker

> A futuristic real-time cryptocurrency tracking dashboard inspired by CoinMarketCap, CoinGecko, Binance, and TradingView.

![React](https://img.shields.io/badge/React-18.x-61DAFB?logo=react)
![Vite](https://img.shields.io/badge/Vite-5.x-646CFF?logo=vite)
![Chart.js](https://img.shields.io/badge/Chart.js-Live%20Charts-FF6384)
![API](https://img.shields.io/badge/API-CoinGecko-orange)
![License](https://img.shields.io/badge/License-MIT-green)

---

# 👨‍💻 Intern Information

| Field            | Details                                               |
| ---------------- | ----------------------------------------------------- |
| **Intern ID**    | CITS2453                                              |
| **Full Name**    | Bese Hema Sagar                                       |
| **Internship**   | 30th may 2026 - 25th july 2026 (CodTech IT Solutions) |
| **Project Name** | CryptoPulse – Real-Time Crypto Tracker                |
| **Repository**   | CODTECH-CryptoPulse-Real-Time-Crypto-Tracker          |

---

# 🚀 Overview

**CryptoPulse** is a modern cryptocurrency tracking platform that provides real-time market data, live price updates, trending cryptocurrencies, interactive charts, market statistics, crypto news, and personalized watchlists.

The application delivers a premium dark-mode cyberpunk dashboard experience with glassmorphism effects, neon animations, real-time API integration, and responsive design.

---

# ✨ Features

## 📈 Live Cryptocurrency Tracking

* Real-time cryptocurrency prices
* Market capitalization tracking
* Trading volume updates
* 24-hour percentage changes
* Auto-refresh every 30 seconds

Supported coins include:

* Bitcoin (BTC)
* Ethereum (ETH)
* Solana (SOL)
* XRP
* Dogecoin (DOGE)
* Cardano (ADA)
* Binance Coin (BNB)
* And many more...

---

## 🔥 Trending Coins

* Live trending cryptocurrencies
* Coin rankings
* Market popularity tracking
* Trending coin cards with animations

---

## 📊 Interactive Charts

Built using Chart.js.

Features:

* Live price charts
* 24 Hours View
* 7 Days View
* 30 Days View
* 1 Year View
* Historical performance visualization

---

## 💹 Market Statistics

Display global crypto market data:

* Total Market Capitalization
* Total Trading Volume
* Bitcoin Dominance
* Ethereum Dominance
* Market Trends
* Fear & Greed Index

---

## 📰 Crypto News

Latest cryptocurrency news powered by APIs.

Displays:

* News Image
* Headline
* Description
* Source
* Publication Date
* Read More Link

---

## ⭐ Watchlist

Users can:

* Add favorite cryptocurrencies
* Remove cryptocurrencies
* Save watchlist using localStorage
* Access favorites anytime

---

## 🔍 Search & Filter

Powerful search functionality:

* Search cryptocurrencies instantly
* Filter coins
* Sort by:

  * Market Cap
  * Price
  * Volume
  * Rank
  * 24h Change

---

## 🎨 Premium UI & Animations

### Cyberpunk Theme

* Dark Mode Only
* Neon Glow Effects
* Glassmorphism Design
* Animated Background
* Floating Crypto Icons
* Gradient Borders

### Framer Motion Animations

* Page Transitions
* Hover Effects
* Card Animations
* Loading Skeletons
* Live Counter Animations

---

# 🌐 API Integrations

## CoinGecko API

Used for:

* Cryptocurrency Prices
* Market Data
* Coin Details
* Trending Coins
* Historical Charts

API:

https://api.coingecko.com

---

## Crypto News API

Used for:

* Cryptocurrency News
* Market Updates
* Blockchain Articles

Options:

* CryptoPanic API
* NewsData API

---

# 📱 Pages & Routes

| Route        | Page         | Description                           |
| ------------ | ------------ | ------------------------------------- |
| `/`          | Home         | Hero, Market Overview, Trending Coins |
| `/markets`   | Markets      | Live Cryptocurrency Table             |
| `/coin/:id`  | Coin Details | Individual Coin Information           |
| `/trending`  | Trending     | Top Trending Coins                    |
| `/news`      | News         | Latest Crypto News                    |
| `/watchlist` | Watchlist    | Saved Cryptocurrencies                |

---

# 📂 Project Structure

```bash
src/
├── assets/
│
├── components/
│   ├── Navbar.jsx
│   ├── Hero.jsx
│   ├── CryptoCard.jsx
│   ├── TrendingCard.jsx
│   ├── MarketTable.jsx
│   ├── NewsCard.jsx
│   ├── Loader.jsx
│   └── PriceChart.jsx
│
├── pages/
│   ├── Home.jsx
│   ├── Markets.jsx
│   ├── CoinDetails.jsx
│   ├── Trending.jsx
│   ├── News.jsx
│   └── Watchlist.jsx
│
├── services/
│   ├── cryptoApi.js
│   └── newsApi.js
│
├── context/
│   └── CryptoContext.jsx
│
├── App.jsx
├── main.jsx
└── index.css
```

---

# 🛠️ Technology Stack

| Technology       | Purpose               |
| ---------------- | --------------------- |
| React 18         | Frontend Framework    |
| Vite             | Build Tool            |
| React Router DOM | Routing               |
| Axios            | API Requests          |
| Chart.js         | Data Visualization    |
| React ChartJS 2  | React Charts          |
| Framer Motion    | Animations            |
| React Icons      | Icons                 |
| LocalStorage     | Watchlist Persistence |
| CoinGecko API    | Cryptocurrency Data   |

---

# ⚙️ Installation & Setup

## Clone Repository

```bash
git clone https://github.com/hemasagarbese/CODTECH-CryptoPulse-Real-Time-Crypto-Tracker.git

cd CODTECH-CryptoPulse-Real-Time-Crypto-Tracker
```

## Install Dependencies

```bash
npm install
```

## Start Development Server

```bash
npm run dev
```

## Build for Production

```bash
npm run build
```

---

# 🎯 Key Highlights

### Real-Time Updates

* Live cryptocurrency prices
* Auto refresh every 30 seconds
* Dynamic market statistics

### Professional Dashboard

* CoinMarketCap-inspired UI
* TradingView-style charts
* Binance-inspired market table

### Responsive Design

* Desktop
* Tablet
* Mobile

### User Features

* Watchlist
* Search
* Filters
* News Feed

---

# 📜 License

This project was developed as part of the **CodTech IT Solutions Frontend Development Internship** and is intended for educational and portfolio purposes.

---

# ❤️ Developed By

### Bese Hema Sagar

**CodTech Frontend Development Internship 2026**

Project: **CryptoPulse – Real-Time Crypto Tracker**

Repository: **CODTECH-CryptoPulse-Real-Time-Crypto-Tracker**

---

*"Track the Market. Analyze Trends. Stay Ahead with CryptoPulse."* 🚀₿
