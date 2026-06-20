import React, { useState, useEffect } from 'react';
import { cryptoApi } from '../services/cryptoApi';
import CryptoCard from './CryptoCard';

const GainersLosers = () => {
  const [gainers, setGainers] = useState([]);
  const [losers, setLosers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCoins = async () => {
      try {
        const data = await cryptoApi.getCoinsMarkets(1, 100);
        // Sort for gainers
        const sortedDesc = [...data].sort((a, b) => b.price_change_percentage_24h - a.price_change_percentage_24h);
        setGainers(sortedDesc.slice(0, 4));
        
        // Sort for losers
        const sortedAsc = [...data].sort((a, b) => a.price_change_percentage_24h - b.price_change_percentage_24h);
        setLosers(sortedAsc.slice(0, 4));
      } catch (error) {
        console.error("Failed to fetch gainers and losers:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchCoins();
  }, []);

  if (loading) {
    return (
      <div className="cards-grid">
        {[1, 2, 3, 4].map(i => (
          <div key={i} className="skeleton" style={{ height: '150px' }}></div>
        ))}
      </div>
    );
  }

  return (
    <div>
      <h3 className="text-gradient" style={{ marginBottom: '1.5rem', marginTop: '3rem' }}>🔥 Top Gainers (24h)</h3>
      <div className="cards-grid" style={{ marginTop: '0', marginBottom: '2rem' }}>
        {gainers.map(coin => <CryptoCard key={coin.id} coin={coin} />)}
      </div>

      <h3 className="text-gradient" style={{ marginBottom: '1.5rem', marginTop: '3rem' }}>❄️ Top Losers (24h)</h3>
      <div className="cards-grid" style={{ marginTop: '0', marginBottom: '2rem' }}>
        {losers.map(coin => <CryptoCard key={coin.id} coin={coin} />)}
      </div>
    </div>
  );
};

export default GainersLosers;
