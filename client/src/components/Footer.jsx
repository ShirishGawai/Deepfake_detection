import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-6">
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="text-lg font-semibold">
          Deepfake Detection © {new Date().getFullYear()}
        </div>
        {/* <div className="flex gap-4">
          <Link to="/" className="hover:text-white transition-colors">Home</Link>
          <Link to="/demo" className="hover:text-white transition-colors">Demo</Link>
          <a href="#contact" className="hover:text-white transition-colors">Contact</a>
        </div> */}
      </div>
    </footer>
  );
};

export default Footer;
