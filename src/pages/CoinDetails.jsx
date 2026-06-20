import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { cryptoApi } from '../services/cryptoApi';
import { useCrypto } from '../context/CryptoContext';
import PriceChart from '../components/PriceChart';
import { FaStar, FaRegStar } from 'react-icons/fa';

const CoinDetails = () => {
  const { id } = useParams();
  const [coin, setCoin] = useState(null);
  const [loading, setLoading] = useState(true);
  const { symbol, isInWatchlist, addToWatchlist, removeFromWatchlist } = useCrypto();

  useEffect(() => {
    const fetchDetails = async () => {
      setLoading(true);
      try {
        const data = await cryptoApi.getCoinDetails(id);
        setCoin(data);
      } catch (error) {
        console.error("Failed to fetch coin details", error);
      } finally {
        setLoading(false);
      }
    };
    fetchDetails();
  }, [id]);

  if (loading || !coin) {
    return (
      <div className="page-container" style={{ textAlign: 'center', paddingTop: '4rem' }}>
        <div className="skeleton" style={{ width: '150px', height: '150px', borderRadius: '50%', margin: '0 auto 2rem' }}></div>
        <div className="skeleton" style={{ width: '300px', height: '40px', margin: '0 auto 1rem' }}></div>
        <div className="skeleton" style={{ width: '100%', height: '400px', margin: '2rem auto' }}></div>
      </div>
    );
  }

  const isWatchlisted = isInWatchlist(coin.id);
  const handleWatchlistClick = () => {
    if (isWatchlisted) removeFromWatchlist(coin.id);
    else addToWatchlist(coin);
  };

  return (
    <div className="page-container animate-fadeIn">
      <div className="bg-orb orb-1"></div>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <img src={coin.image.large} alt={coin.name} style={{ width: '80px', height: '80px', borderRadius: '50%' }} />
          <div>
            <h1 className="page-title text-gradient" style={{ margin: 0, textAlign: 'left' }}>{coin.name}</h1>
            <span style={{ background: 'var(--card-bg)', padding: '0.2rem 0.5rem', borderRadius: '4px', textTransform: 'uppercase', color: 'var(--text-secondary)' }}>
              {coin.symbol} • Rank #{coin.market_cap_rank}
            </span>
          </div>
        </div>
        <button 
          className={`btn-outline ${isWatchlisted ? 'active' : ''}`}
          onClick={handleWatchlistClick}
          style={{ borderColor: isWatchlisted ? 'var(--accent-orange)' : '', color: isWatchlisted ? 'var(--accent-orange)' : '' }}
        >
          {isWatchlisted ? <><FaStar /> Watchlisted</> : <><FaRegStar /> Add to Watchlist</>}
        </button>
      </div>

      <div className="cards-grid" style={{ marginTop: '0', marginBottom: '2rem' }}>
        <div className="glass-panel crypto-card" style={{ padding: '2rem' }}>
          <span className="stat-label">Current Price</span>
          <span className="stat-value text-gradient" style={{ fontSize: '2.5rem' }}>
            {symbol}{coin.market_data.current_price.usd.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 6 })}
          </span>
          <span className={`coin-change ${coin.market_data.price_change_percentage_24h >= 0 ? 'positive-change' : 'negative-change'}`}>
            {coin.market_data.price_change_percentage_24h >= 0 ? '▲' : '▼'} {Math.abs(coin.market_data.price_change_percentage_24h).toFixed(2)}% (24h)
          </span>
        </div>
        <div className="glass-panel crypto-card">
          <span className="stat-label">Market Cap</span>
          <span className="stat-value">{symbol}{coin.market_data.market_cap.usd.toLocaleString()}</span>
        </div>
        <div className="glass-panel crypto-card">
          <span className="stat-label">24h Volume</span>
          <span className="stat-value">{symbol}{coin.market_data.total_volume.usd.toLocaleString()}</span>
        </div>
        <div className="glass-panel crypto-card">
          <span className="stat-label">Circulating Supply</span>
          <span className="stat-value">{coin.market_data.circulating_supply.toLocaleString()} {coin.symbol.toUpperCase()}</span>
        </div>
      </div>

      <PriceChart coinId={id} />

      <div className="glass-panel" style={{ marginTop: '2rem', padding: '2rem' }}>
        <h3 className="text-gradient" style={{ marginBottom: '1rem' }}>About {coin.name}</h3>
        <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8 }} dangerouslySetInnerHTML={{ __html: coin.description.en || 'No description available.' }} />
      </div>
    </div>
  );
};

export default CoinDetails;
