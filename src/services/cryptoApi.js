import axios from 'axios';

const BASE_URL = 'https://api.coingecko.com/api/v3';

// Create an axios instance
const api = axios.create({
  baseURL: BASE_URL,
});

// Since CoinGecko has rate limits, we should ideally handle retries or cache,
// but for this project we'll just expose standard calls.

export const cryptoApi = {
  // Get global market data
  getGlobalData: async () => {
    const response = await api.get('/global');
    return response.data;
  },

  // Get trending coins
  getTrendingCoins: async () => {
    const response = await api.get('/search/trending');
    return response.data;
  },

  // Get top N coins by market cap
  getCoinsMarkets: async (page = 1, perPage = 100, vsCurrency = 'usd') => {
    const response = await api.get('/coins/markets', {
      params: {
        vs_currency: vsCurrency,
        order: 'market_cap_desc',
        per_page: perPage,
        page: page,
        sparkline: false,
        price_change_percentage: '24h,7d',
      },
    });
    return response.data;
  },

  // Get single coin details
  getCoinDetails: async (id) => {
    const response = await api.get(`/coins/${id}`, {
      params: {
        localization: false,
        tickers: false,
        market_data: true,
        community_data: false,
        developer_data: false,
        sparkline: false,
      },
    });
    return response.data;
  },

  // Get coin market chart (historical data)
  getCoinMarketChart: async (id, days = '1', vsCurrency = 'usd') => {
    const response = await api.get(`/coins/${id}/market_chart`, {
      params: {
        vs_currency: vsCurrency,
        days: days,
      },
    });
    return response.data;
  },
  
  // Search coins
  searchCoins: async (query) => {
    const response = await api.get('/search', {
      params: {
        query: query
      }
    });
    return response.data;
  },

  // Get Crypto News from CryptoCompare API (Free, no key needed for basic)
  getCryptoNews: async () => {
    const response = await axios.get('https://min-api.cryptocompare.com/data/v2/news/?lang=EN');
    return response.data.Data;
  }
};
