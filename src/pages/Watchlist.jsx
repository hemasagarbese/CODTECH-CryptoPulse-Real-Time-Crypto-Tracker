import React from 'react';
import { useCrypto } from '../context/CryptoContext';
import CryptoCard from '../components/CryptoCard';
import { Link } from 'react-router-dom';
import { FaArrowRight } from 'react-icons/fa';

const Watchlist = () => {
  const { watchlist } = useCrypto();

  return (
    <div className="page-container animate-fadeIn">
      <div className="bg-orb orb-2"></div>
      <h1 className="page-title text-gradient">Your Watchlist</h1>
      
      {watchlist.length === 0 ? (
        <div className="glass-panel" style={{ padding: '4rem 2rem', textAlign: 'center', marginTop: '2rem' }}>
          <h2 style={{ marginBottom: '1rem' }}>Your watchlist is empty</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
            Start tracking your favorite cryptocurrencies by adding them to your watchlist.
          </p>
          <Link to="/markets" className="btn-primary">
            Explore Markets <FaArrowRight />
          </Link>
        </div>
      ) : (
        <div className="cards-grid">
          {watchlist.map(coin => (
            <CryptoCard key={coin.id} coin={coin} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Watchlist;
