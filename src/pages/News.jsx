import React, { useState, useEffect } from 'react';
import { cryptoApi } from '../services/cryptoApi';

export const NewsCard = ({ news }) => (
  <div className="glass-panel crypto-card" style={{ padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
    <div style={{ width: '100%', height: '200px', overflow: 'hidden' }}>
      <img 
        src={news.imageurl} 
        alt={news.title} 
        style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.3s ease' }}
        onMouseOver={e => e.currentTarget.style.transform = 'scale(1.05)'}
        onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'}
      />
    </div>
    <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
      <span style={{ fontSize: '0.8rem', color: 'var(--accent-cyan)', fontWeight: 'bold' }}>
        {new Date(news.published_on * 1000).toLocaleString()} • {news.source_info?.name || news.source}
      </span>
      <h3 style={{ margin: '0.5rem 0', fontSize: '1.2rem', lineHeight: '1.4' }}>{news.title}</h3>
      <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: '1.5', flex: 1 }}>
        {news.body.length > 150 ? news.body.substring(0, 150) + '...' : news.body}
      </p>
      <a href={news.url} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none' }}>
        <button className="btn-outline" style={{ marginTop: '1.5rem', width: '100%' }}>Read More</button>
      </a>
    </div>
  </div>
);

const News = () => {
  const [newsList, setNewsList] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const data = await cryptoApi.getCryptoNews();
        setNewsList(data);
      } catch (error) {
        console.error('Failed to fetch news', error);
      } finally {
        setLoading(false);
      }
    };
    fetchNews();
  }, []);

  return (
    <div className="page-container animate-fadeIn">
      <div className="bg-orb orb-3"></div>
      <h1 className="page-title text-gradient">Crypto News</h1>
      <p style={{ textAlign: 'center', color: 'var(--text-secondary)', marginBottom: '3rem' }}>
        Stay updated with the real-time latest happenings in the cryptocurrency and blockchain space.
      </p>
      
      {loading ? (
        <div className="cards-grid">
          {[1, 2, 3, 4, 5, 6].map(i => (
             <div key={i} className="skeleton" style={{ height: '400px' }}></div>
          ))}
        </div>
      ) : (
        <div className="cards-grid">
          {newsList.slice(0, 15).map(news => (
            <NewsCard key={news.id} news={news} />
          ))}
        </div>
      )}
    </div>
  );
};

export default News;
