import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaBitcoin, FaEthereum, FaArrowRight, FaChartLine, FaClock } from 'react-icons/fa';
import { SiSolana, SiCardano } from 'react-icons/si';
import { cryptoApi } from '../services/cryptoApi';

const Hero = () => {
  const [time, setTime] = useState(new Date().toLocaleTimeString());
  const [btcPrice, setBtcPrice] = useState(null);
  const [prevPrice, setPrevPrice] = useState(null);
  const [flashClass, setFlashClass] = useState('');
  const [globalStats, setGlobalStats] = useState(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date().toLocaleTimeString());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const fetchBtc = async () => {
      try {
        const data = await cryptoApi.getCoinDetails('bitcoin');
        const newPrice = data.market_data.current_price.usd;
        if (prevPrice && newPrice !== prevPrice) {
          setFlashClass('price-flash');
          setTimeout(() => setFlashClass(''), 1000);
        }
        setPrevPrice(newPrice);
        setBtcPrice(newPrice);
      } catch (error) {
        console.error(error);
      }
    };
    
    const fetchGlobal = async () => {
      try {
        const data = await cryptoApi.getGlobalData();
        setGlobalStats(data.data);
      } catch (error) {
        console.error('Error fetching global data for hero:', error);
      }
    };

    fetchBtc();
    fetchGlobal();
    const btcTimer = setInterval(fetchBtc, 30000); // Check every 30s
    return () => clearInterval(btcTimer);
  }, [prevPrice]);

  return (
    <section className="hero-section">
      <div className="floating-elements">
        <FaBitcoin className="float-icon icon-btc animate-float" />
        <FaEthereum className="float-icon icon-eth animate-float" />
        <SiSolana className="float-icon icon-sol animate-float" />
        <SiCardano className="float-icon icon-ada animate-float" />
      </div>

      <div className="hero-content animate-slideUp">
        
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
          <div className="glass-panel" style={{ padding: '0.5rem 1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', borderRadius: '50px' }}>
            <FaClock style={{ color: 'var(--accent-cyan)' }} />
            <span style={{ fontWeight: '500', fontSize: '0.9rem' }}>{time}</span>
          </div>
          <div className="glass-panel" style={{ padding: '0.5rem 1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', borderRadius: '50px' }}>
            <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: 'var(--accent-green)', boxShadow: '0 0 10px var(--accent-green)', animation: 'pulse-glow 2s infinite' }}></div>
            <span style={{ fontWeight: '500', fontSize: '0.9rem' }}>Market Status: Active</span>
          </div>
          {btcPrice && (
            <div className={`glass-panel ${flashClass}`} style={{ padding: '0.5rem 1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', borderRadius: '50px', transition: 'background-color 0.5s' }}>
              <FaBitcoin style={{ color: 'var(--accent-orange)' }} />
              <span style={{ fontWeight: '500', fontSize: '0.9rem' }}>
                BTC: <span className="text-gradient">${btcPrice.toLocaleString()}</span>
              </span>
            </div>
          )}
        </div>

        <h1 className="hero-title text-gradient">Track Cryptocurrency Markets In Real Time</h1>
        <p className="hero-subtitle">
          Monitor Bitcoin, Ethereum, Solana and thousands of cryptocurrencies with live market updates, advanced charts, and real-time news.
        </p>
        <div className="hero-buttons">
          <Link to="/markets" className="btn-primary">
            View Markets <FaArrowRight />
          </Link>
          <Link to="/trends" className="btn-outline">
            Explore Trends <FaChartLine />
          </Link>
        </div>

        <div className="hero-stats">
          <div className="glass-panel hero-stat-card">
            <span className="stat-label">Active Cryptos</span>
            <span className="stat-value text-gradient">
              {globalStats ? globalStats.active_cryptocurrencies.toLocaleString() : '...'}
            </span>
          </div>
          <div className="glass-panel hero-stat-card">
            <span className="stat-label">Total Market Cap</span>
            <span className="stat-value text-gradient">
              {globalStats ? `$${(globalStats.total_market_cap.usd / 1e12).toFixed(2)}T` : '...'}
            </span>
          </div>
          <div className="glass-panel hero-stat-card">
            <span className="stat-label">24h Volume</span>
            <span className="stat-value text-gradient">
              {globalStats ? `$${(globalStats.total_volume.usd / 1e9).toFixed(2)}B` : '...'}
            </span>
          </div>
          <div className="glass-panel hero-stat-card">
            <span className="stat-label">Exchanges</span>
            <span className="stat-value text-gradient">
              {globalStats ? globalStats.markets.toLocaleString() : '...'}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
