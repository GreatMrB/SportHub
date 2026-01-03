// src/App.jsx (Финальный код)
import React from 'react';
import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar'; 
import HomeContent from './components/HomeContent'; 
import Schedule from './components/Schedule'; 
import About from './components/About';

function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <Navbar />
        <main>
          <Routes>
            {/* Используем реальные компоненты страниц: */}
            <Route path="/" element={<HomeContent />} /> 
            <Route path="/schedule" element={<Schedule />} /> 
            <Route path="/about" element={<About />} />
            <Route path="/results" element={<h1>СТРАНИЦА РЕЗУЛЬТАТОВ</h1>} />
          </Routes>
        </main>
        <footer>
          <p>© 2025 Sport Hub</p>
        </footer>
      </div>
    </BrowserRouter>
  );
}
export default App;