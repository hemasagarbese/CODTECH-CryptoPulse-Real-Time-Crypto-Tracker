import React from 'react';
import { Link } from 'react-router-dom';
import { FaStar, FaRegStar } from 'react-icons/fa';
import { useCrypto } from '../context/CryptoContext';

const CryptoCard = ({ coin }) => {
  const { symbol, isInWatchlist, addToWatchlist, removeFromWatchlist } = useCrypto();
  const isWatchlisted = isInWatchlist(coin.id);

  const handleWatchlistClick = (e) => {
    e.preventDefault();
    if (isWatchlisted) {
      removeFromWatchlist(coin.id);
    } else {
      addToWatchlist(coin);
    }
  };

  const isPositive = coin.price_change_percentage_24h >= 0;

  return (
    <Link to={`/coin/${coin.id}`} className="glass-panel crypto-card animate-fadeIn">
      <div className="card-header">
        <div className="coin-identity">
          <img src={coin.image} alt={coin.name} className="coin-logo" />
          <div className="coin-info">
            <span className="coin-name">{coin.name}</span>
            <span className="coin-symbol">{coin.symbol}</span>
          </div>
        </div>
        <button 
          className={`watchlist-btn ${isWatchlisted ? 'active' : ''}`}
          onClick={handleWatchlistClick}
        >
          {isWatchlisted ? <FaStar /> : <FaRegStar />}
        </button>
      </div>
      
      <div className="card-body">
        <span className="coin-price">
          {symbol}{(coin.current_price || 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 6 })}
        </span>
        <span className={`coin-change ${isPositive ? 'positive-change' : 'negative-change'}`}>
          {isPositive ? '▲' : '▼'} {Math.abs(coin.price_change_percentage_24h || 0).toFixed(2)}%
        </span>
      </div>
    </Link>
  );
};

export default CryptoCard;
