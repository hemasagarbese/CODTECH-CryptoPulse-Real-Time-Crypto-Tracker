import React, { createContext, useContext, useState, useEffect } from 'react';

const CryptoContext = createContext();

export const useCrypto = () => useContext(CryptoContext);

export const CryptoProvider = ({ children }) => {
  const [currency, setCurrency] = useState('usd');
  const [symbol, setSymbol] = useState('$');
  
  // Watchlist stored in local storage
  const [watchlist, setWatchlist] = useState(() => {
    const saved = localStorage.getItem('cryptoWatchlist');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('cryptoWatchlist', JSON.stringify(watchlist));
  }, [watchlist]);

  useEffect(() => {
    if (currency === 'usd') setSymbol('$');
    else if (currency === 'eur') setSymbol('€');
    else if (currency === 'inr') setSymbol('₹');
  }, [currency]);

  const addToWatchlist = (coin) => {
    if (!watchlist.find(item => item.id === coin.id)) {
      setWatchlist([...watchlist, { 
        id: coin.id, 
        name: coin.name, 
        symbol: coin.symbol, 
        image: coin.image?.small || coin.image, 
        current_price: coin.current_price,
        price_change_percentage_24h: coin.price_change_percentage_24h
      }]);
    }
  };

  const removeFromWatchlist = (id) => {
    setWatchlist(watchlist.filter(coin => coin.id !== id));
  };

  const isInWatchlist = (id) => {
    return watchlist.some(coin => coin.id === id);
  };

  return (
    <CryptoContext.Provider value={{
      currency,
      setCurrency,
      symbol,
      watchlist,
      addToWatchlist,
      removeFromWatchlist,
      isInWatchlist
    }}>
      {children}
    </CryptoContext.Provider>
  );
};
