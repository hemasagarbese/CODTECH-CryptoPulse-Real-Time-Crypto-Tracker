import React, { useState, useEffect } from 'react';
import Hero from '../components/Hero';
import MarketOverview from '../components/MarketOverview';
import GainersLosers from '../components/GainersLosers';
import ThemeShowcase from '../components/ThemeShowcase';
import { NewsCard } from './News';
import { Link } from 'react-router-dom';
import { FaArrowRight } from 'react-icons/fa';
import { cryptoApi } from '../services/cryptoApi';

const Home = () => {
  const [newsPreview, setNewsPreview] = useState([]);
  const [loadingNews, setLoadingNews] = useState(true);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const data = await cryptoApi.getCryptoNews();
        setNewsPreview(data.slice(0, 3)); // Take top 3 news for preview
      } catch (error) {
        console.error('Failed to fetch news preview', error);
      } finally {
        setLoadingNews(false);
      }
    };
    fetchNews();
  }, []);

  return (
    <div className="page-container animate-fadeIn" style={{ paddingTop: '1rem' }}>
      <div className="bg-orb orb-1"></div>
      <div className="bg-orb orb-2"></div>
      
      <Hero />
      
      <section className="trending-section" style={{ marginTop: '2rem' }}>
        <div className="section-header">
          <h2 className="text-gradient">Global Market Overview</h2>
        </div>
        <MarketOverview />
      </section>

      <section className="gainers-losers-section" style={{ marginTop: '4rem' }}>
        <div className="section-header">
          <h2 className="text-gradient">Market Movers</h2>
          <Link to="/markets" style={{ color: 'var(--accent-cyan)', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 'bold' }}>
            View All Markets <FaArrowRight />
          </Link>
        </div>
        <GainersLosers />
      </section>

      <ThemeShowcase />

      <section className="news-preview-section" style={{ marginTop: '4rem', marginBottom: '4rem' }}>
        <div className="section-header">
          <h2 className="text-gradient">Latest Crypto News</h2>
          <Link to="/news" style={{ color: 'var(--accent-purple)', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 'bold' }}>
            Read More News <FaArrowRight />
          </Link>
        </div>
        {loadingNews ? (
          <div className="cards-grid">
            {[1, 2, 3].map(i => (
               <div key={i} className="skeleton" style={{ height: '300px' }}></div>
            ))}
          </div>
        ) : (
          <div className="cards-grid">
            {newsPreview.map(news => (
              <NewsCard key={news.id} news={news} />
            ))}
          </div>
        )}
      </section>
      
    </div>
  );
};

export default Home;
