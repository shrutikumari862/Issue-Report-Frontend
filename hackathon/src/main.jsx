import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import './index.css'
import App from './App.jsx'
import { Header } from './components/Header.jsx';
import { Footer } from './components/Footer.jsx';

createRoot(document.getElementById('root')).render(
  <Router>
    <Header/>
    <App />
    <Footer/>
  </Router>,
)
