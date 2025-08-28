import React, { useState } from 'react';
import './UrlShortener.css';

const UrlShortener = () => {
  const [originalUrl, setOriginalUrl] = useState('');
  const [shortUrl, setShortUrl] = useState('');
  const [customCode, setCustomCode] = useState('');
  const [validity, setValidity] = useState(30); // Default validity in days
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const generateShortCode = () => {
    return customCode || Math.random().toString(36).substring(2, 8);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!originalUrl.trim()) {
      setError('Please enter a URL');
      return;
    }

    if (!originalUrl.startsWith('http://') && !originalUrl.startsWith('https://')) {
      setError('Please enter a valid URL (include http:// or https://)');
      return;
    }

    setIsLoading(true);
    setError('');
    
    // Simulate API call with timeout
    setTimeout(() => {
      const shortCode = generateShortCode();
      const generatedShortUrl = `http://localhost:3000/${shortCode}`;
      setShortUrl(generatedShortUrl);
      setIsLoading(false);
      
      // Save to localStorage with validity
      const savedUrls = JSON.parse(localStorage.getItem('shortenedUrls') || '[]');
      savedUrls.push({
        original: originalUrl,
        short: generatedShortUrl,
        validity: validity,
        createdAt: new Date().toISOString()
      });
      localStorage.setItem('shortenedUrls', JSON.stringify(savedUrls));
    }, 1000);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(shortUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="url-shortener">
      <div className="url-shortener-card">
        <h2>URL Shortener</h2>
        <p className="description">
          Shorten your long URLs and make them easier to share
        </p>
        
        <form onSubmit={handleSubmit} className="url-form">
          <div className="input-group">
            <div className="input-row">
              <input
                type="url"
                value={originalUrl}
                onChange={(e) => setOriginalUrl(e.target.value)}
                placeholder="Enter your long URL here..."
                className="url-input"
                required
              />
            </div>
            <div className="input-row">
              <input
                type="text"
                value={customCode}
                onChange={(e) => setCustomCode(e.target.value)}
                placeholder="Custom shortcode (optional)"
                className="url-input"
              />
              <input
                type="number"
                value={validity}
                onChange={(e) => setValidity(e.target.value)}
                placeholder="Validity in days"
                className="url-input"
              />
            </div>
            <div className="input-row">
              <button 
                type="submit" 
                className="shorten-btn"
                disabled={isLoading}
              >
                {isLoading ? 'Shortening...' : 'Shorten URL'}
              </button>
            </div>
          </div>
          
          {error && <div className="error-message">{error}</div>}
        </form>

        {shortUrl && (
          <div className="result-section">
            <h3>Your Short URL:</h3>
            <div className="short-url-display">
              <span className="short-url">{shortUrl}</span>
              <button 
                onClick={copyToClipboard} 
                className={`copy-btn ${copied ? 'copied' : ''}`}
              >
                {copied ? 'Copied!' : 'Copy'}
              </button>
            </div>
            <p className="success-message">
              URL shortened successfully! Click "Copy" to share it.
            </p>
          </div>
        )}
      </div>

      {/* <div className="features-section">
        <h3>Why use our URL shortener?</h3>
        <div className="features-grid">
          <div className="feature">
            <span className="feature-icon"></span>
            <h4>Fast & Reliable</h4>
            <p>Instant URL shortening with 99.9% uptime</p>
          </div>
          <div className="feature">
            <span className="feature-icon"></span>
            <h4>Secure</h4>
            <p>All URLs are encrypted and secure</p>
          </div>
          <div className="feature">
            <span className="feature-icon"></span>
            <h4>Analytics</h4>
            <p>Track clicks and engagement metrics</p>
          </div>
        </div>
      </div> */}
    </div>
  );
};

export default UrlShortener;
