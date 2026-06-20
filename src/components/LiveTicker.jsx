import React, { useState, useEffect } from 'react';
import { cryptoApi } from '../services/cryptoApi';
import { useCrypto } from '../context/CryptoContext';
import { Link } from 'react-router-dom';

const LiveTicker = () => {
  const [coins, setCoins] = useState([]);
  const { symbol } = useCrypto();

  useEffect(() => {
    const fetchTickerData = async () => {
      try {
        const data = await cryptoApi.getCoinsMarkets(1, 10);
        setCoins(data);
      } catch (error) {
        console.error("Failed to fetch ticker data", error);
      }
    };
    fetchTickerData();
    const interval = setInterval(fetchTickerData, 60000); // update every minute
    return () => clearInterval(interval);
  }, []);

  if (coins.length === 0) return null;

  return (
    <div style={{
      width: '100%',
      background: 'rgba(0,0,0,0.5)',
      borderBottom: '1px solid var(--card-border)',
      overflow: 'hidden',
      padding: '0.5rem 0',
      position: 'relative',
      zIndex: 10
    }}>
      <div className="animate-marquee" style={{ paddingLeft: '100%' }}>
        {coins.map((coin, index) => (
          <Link to={`/coin/${coin.id}`} key={coin.id} style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            marginRight: '3rem',
            color: '#fff',
            textDecoration: 'none'
          }}>
            <span style={{ fontWeight: 'bold', color: 'var(--text-secondary)' }}>{index + 1}</span>
            <img src={coin.image} alt={coin.symbol} style={{ width: '16px', height: '16px', borderRadius: '50%' }} />
            <span style={{ textTransform: 'uppercase', fontWeight: 'bold' }}>{coin.symbol}</span>
            <span>{symbol}{coin.current_price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 4 })}</span>
            <span className={coin.price_change_percentage_24h >= 0 ? 'positive-change' : 'negative-change'} style={{ fontSize: '0.9rem' }}>
              {coin.price_change_percentage_24h >= 0 ? '▲' : '▼'} {Math.abs(coin.price_change_percentage_24h).toFixed(2)}%
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default LiveTicker;
