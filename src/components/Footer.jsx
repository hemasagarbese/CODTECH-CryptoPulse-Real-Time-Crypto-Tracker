import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="footer">
      <p>&copy; {new Date().getFullYear()} CryptoPulse. All rights reserved. Data provided by CoinGecko.</p>
    </footer>
  );
};

export default Footer;
