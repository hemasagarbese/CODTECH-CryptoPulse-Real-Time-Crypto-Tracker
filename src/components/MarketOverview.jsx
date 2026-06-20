import React, { useState, useEffect } from 'react';
import { cryptoApi } from '../services/cryptoApi';

const MarketOverview = () => {
  const [globalData, setGlobalData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchGlobalData = async () => {
      try {
        const data = await cryptoApi.getGlobalData();
        setGlobalData(data.data);
      } catch (error) {
        console.error('Failed to fetch global market data:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchGlobalData();
  }, []);

  if (loading || !globalData) {
    return (
      <div className="cards-grid">
        {[1, 2, 3, 4].map(i => (
          <div key={i} className="glass-panel crypto-card skeleton" style={{ height: '120px' }}></div>
        ))}
      </div>
    );
  }

  const mcap = globalData.total_market_cap.usd / 1e12; // in Trillions
  const vol = globalData.total_volume.usd / 1e9; // in Billions
  const btcDom = globalData.market_cap_percentage.btc;

  return (
    <div className="cards-grid" style={{ marginTop: '0', marginBottom: '4rem' }}>
      <div className="glass-panel crypto-card">
        <h3 className="stat-label">Global Market Cap</h3>
        <p className="stat-value text-gradient">${mcap.toFixed(2)}T</p>
        <span className={`coin-change ${globalData.market_cap_change_percentage_24h_usd >= 0 ? 'positive-change' : 'negative-change'}`}>
          {globalData.market_cap_change_percentage_24h_usd.toFixed(2)}% (24h)
        </span>
      </div>
      
      <div className="glass-panel crypto-card">
        <h3 className="stat-label">24h Volume</h3>
        <p className="stat-value text-gradient">${vol.toFixed(2)}B</p>
      </div>

      <div className="glass-panel crypto-card">
        <h3 className="stat-label">BTC Dominance</h3>
        <p className="stat-value text-gradient">{btcDom.toFixed(2)}%</p>
      </div>

      <div className="glass-panel crypto-card">
        <h3 className="stat-label">Active Cryptocurrencies</h3>
        <p className="stat-value text-gradient">{globalData.active_cryptocurrencies.toLocaleString()}</p>
      </div>
    </div>
  );
};

export default MarketOverview;
