import React, { useState, useEffect } from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { cryptoApi } from '../services/cryptoApi';
import { useCrypto } from '../context/CryptoContext';

const CustomTooltip = ({ active, payload, label, symbol }) => {
  if (active && payload && payload.length) {
    return (
      <div className="custom-tooltip">
        <p className="tooltip-label">{label}</p>
        <p className="tooltip-value text-gradient">
          {symbol}{payload[0].value.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 6 })}
        </p>
      </div>
    );
  }
  return null;
};

const PriceChart = ({ coinId }) => {
  const [chartData, setChartData] = useState([]);
  const [days, setDays] = useState('1');
  const [loading, setLoading] = useState(true);
  const { symbol, currency } = useCrypto();

  useEffect(() => {
    const fetchChartData = async () => {
      setLoading(true);
      try {
        const data = await cryptoApi.getCoinMarketChart(coinId, days, currency);
        const formattedData = data.prices.map((price) => {
          let date = new Date(price[0]);
          let time = days === '1' 
            ? date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            : date.toLocaleDateString();
          return {
            time,
            price: price[1],
          };
        });
        setChartData(formattedData);
      } catch (error) {
        console.error("Failed to fetch chart data", error);
      } finally {
        setLoading(false);
      }
    };
    fetchChartData();
  }, [coinId, days, currency]);

  return (
    <div className="chart-container glass-panel">
      <div className="chart-header">
        <h3 style={{ margin: 0 }}>Price Chart</h3>
        <div className="chart-filters">
          <button className={`chart-filter-btn ${days === '1' ? 'active' : ''}`} onClick={() => setDays('1')}>24h</button>
          <button className={`chart-filter-btn ${days === '7' ? 'active' : ''}`} onClick={() => setDays('7')}>7d</button>
          <button className={`chart-filter-btn ${days === '30' ? 'active' : ''}`} onClick={() => setDays('30')}>30d</button>
          <button className={`chart-filter-btn ${days === '365' ? 'active' : ''}`} onClick={() => setDays('365')}>1y</button>
        </div>
      </div>
      
      {loading ? (
        <div className="skeleton" style={{ width: '100%', height: '300px' }}></div>
      ) : (
        <div style={{ width: '100%', height: 300 }}>
          <ResponsiveContainer>
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#00F5FF" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#00F5FF" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <XAxis dataKey="time" stroke="#9CA3AF" tick={{fill: '#9CA3AF'}} tickLine={false} axisLine={false} minTickGap={30} />
              <YAxis domain={['auto', 'auto']} stroke="#9CA3AF" tick={{fill: '#9CA3AF'}} tickLine={false} axisLine={false} width={80} tickFormatter={(value) => `${symbol}${value.toLocaleString()}`} />
              <Tooltip content={<CustomTooltip symbol={symbol} />} />
              <Area type="monotone" dataKey="price" stroke="#00F5FF" strokeWidth={2} fillOpacity={1} fill="url(#colorPrice)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
};

export default PriceChart;
