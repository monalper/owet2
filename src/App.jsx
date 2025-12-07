
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { WeatherProvider } from './context/WeatherContext';
import Home from './pages/Home';
import CityDetail from './pages/CityDetail';
import Header from './components/Header';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <WeatherProvider>
      <Router>
        <div className="app-layout">
          <Header />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/city/:cityName" element={<CityDetail />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </WeatherProvider>
  );
}

export default App;

