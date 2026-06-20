import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { cryptoApi } from '../services/cryptoApi';
import { useCrypto } from '../context/CryptoContext';
import SearchBar from '../components/SearchBar';

const Markets = () => {
  const [coins, setCoins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(1);
  const { symbol } = useCrypto();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCoins = async () => {
      setLoading(true);
      try {
        const data = await cryptoApi.getCoinsMarkets(page, 100);
        setCoins(data);
      } catch (error) {
        console.error("Error fetching coins:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchCoins();
  }, [page]);

  const filteredCoins = coins.filter(coin => 
    coin.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    coin.symbol.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="page-container animate-fadeIn">
      <div className="bg-orb orb-3"></div>
      <h1 className="page-title text-gradient">Cryptocurrency Markets</h1>
      
      <div className="market-controls">
        <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
      </div>

      <div className="crypto-table-container">
        {loading ? (
          <div style={{ padding: '2rem', textAlign: 'center' }}>
            <div className="skeleton" style={{ height: '50px', marginBottom: '1rem' }}></div>
            <div className="skeleton" style={{ height: '50px', marginBottom: '1rem' }}></div>
            <div className="skeleton" style={{ height: '50px', marginBottom: '1rem' }}></div>
          </div>
        ) : (
          <table className="crypto-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Coin</th>
                <th>Price</th>
                <th>24h Change</th>
                <th>Market Cap</th>
                <th>Volume (24h)</th>
              </tr>
            </thead>
            <tbody>
              {filteredCoins.map((coin, index) => (
                <tr key={coin.id} onClick={() => navigate(`/coin/${coin.id}`)}>
                  <td>{(page - 1) * 100 + index + 1}</td>
                  <td>
                    <div className="table-coin-cell">
                      <img src={coin.image} alt={coin.name} style={{ width: '30px', height: '30px', borderRadius: '50%' }} />
                      <div>
                        <div style={{ fontWeight: '600' }}>{coin.name}</div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>{coin.symbol}</div>
                      </div>
                    </div>
                  </td>
                  <td style={{ fontWeight: '500' }}>
                    {symbol}{coin.current_price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 6 })}
                  </td>
                  <td className={coin.price_change_percentage_24h >= 0 ? 'positive-change' : 'negative-change'}>
                    {coin.price_change_percentage_24h >= 0 ? '▲' : '▼'} {Math.abs(coin.price_change_percentage_24h).toFixed(2)}%
                  </td>
                  <td>{symbol}{coin.market_cap.toLocaleString()}</td>
                  <td>{symbol}{coin.total_volume.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <div className="pagination">
        <button 
          className="page-btn" 
          disabled={page === 1} 
          onClick={() => setPage(prev => prev - 1)}
        >
          &lt;
        </button>
        <button className="page-btn active">{page}</button>
        <button 
          className="page-btn" 
          onClick={() => setPage(prev => prev + 1)}
        >
          &gt;
        </button>
      </div>
    </div>
  );
};

export default Markets;
