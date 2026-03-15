import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';
import Topics from './pages/Topics';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>COSMORA</h1>
        <p>Explore the Universe of Knowledge</p>
      </header>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/topics" element={<Topics />} />
      </Routes>
    </div>
  );
}

export default App;