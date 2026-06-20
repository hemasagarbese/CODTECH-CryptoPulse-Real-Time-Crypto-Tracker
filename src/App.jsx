import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ParticleBackground from './components/ParticleBackground';
import { FaBitcoin } from 'react-icons/fa';

// Pages
import Home from './pages/Home';
import Markets from './pages/Markets';
import CoinDetails from './pages/CoinDetails';
import Watchlist from './pages/Watchlist';
import Trends from './pages/Trends';
import News from './pages/News';

import './App.css';

function App() {
  return (
    <div className="app-container">
      <ParticleBackground />
      <FaBitcoin className="center-rotating-bitcoin" />
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/markets" element={<Markets />} />
          <Route path="/coin/:id" element={<CoinDetails />} />
          <Route path="/watchlist" element={<Watchlist />} />
          <Route path="/trends" element={<Trends />} />
          <Route path="/news" element={<News />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
