import React, { useState, useEffect } from 'react';
import { cryptoApi } from '../services/cryptoApi';
import { useNavigate } from 'react-router-dom';

const Trends = () => {
  const [trending, setTrending] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchTrending = async () => {
      try {
        const data = await cryptoApi.getTrendingCoins();
        // CoinGecko trending returns { coins: [...] }
        setTrending(data.coins || []);
      } catch (error) {
        console.error("Failed to fetch trending coins:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchTrending();
  }, []);

  return (
    <div className="page-container animate-fadeIn">
      <div className="bg-orb orb-1"></div>
      <h1 className="page-title text-gradient">Market Trends</h1>
      <p style={{ textAlign: 'center', color: 'var(--text-secondary)', marginBottom: '3rem' }}>
        Top trending coins searched by users in the last 24 hours.
      </p>

      {loading ? (
        <div className="cards-grid">
          {[1, 2, 3, 4, 5, 6].map(i => (
            <div key={i} className="skeleton" style={{ height: '150px', borderRadius: '16px' }}></div>
          ))}
        </div>
      ) : (
        <div className="cards-grid">
          {trending.map((item) => {
            const coin = item.item;
            return (
              <div 
                key={coin.id} 
                className="glass-panel crypto-card" 
                onClick={() => navigate(`/coin/${coin.id}`)}
                style={{ cursor: 'pointer' }}
              >
                <div className="card-header">
                  <div className="coin-identity">
                    <img src={coin.small} alt={coin.name} className="coin-logo" />
                    <div className="coin-info">
                      <span className="coin-name">{coin.name}</span>
                      <span className="coin-symbol">{coin.symbol}</span>
                    </div>
                  </div>
                  <span style={{ background: 'var(--accent-purple)', padding: '0.2rem 0.5rem', borderRadius: '4px', fontSize: '0.8rem', fontWeight: 'bold' }}>
                    #{coin.market_cap_rank}
                  </span>
                </div>
                <div className="card-body" style={{ marginTop: '1rem' }}>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                    Price (BTC): <span style={{ color: '#fff' }}>{coin.price_btc.toFixed(8)}</span>
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Trends;
