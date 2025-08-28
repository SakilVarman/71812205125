import React from 'react'
import './App.css'
import UrlShortener from './components/UrlShortener'

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1>URL Shortener</h1>
        <p>Shorten your long URLs quickly and easily</p>
      </header>
      
      <main className="main-content">
        <UrlShortener />
      </main>
    </div>
  )
}

export default App
