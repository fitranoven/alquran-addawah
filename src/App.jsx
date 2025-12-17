import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import SurahDetail from './pages/SurahDetail';
import TafsirDetail from './pages/TafsirDetail';
import SearchPage from './pages/SearchPage';
import AboutPage from './pages/AboutPage';
import PrayerTimesPage from './pages/PrayerTimesPage';
import HadithPage from './pages/HadithPage';

const App = () => {
  return (
    <Router>
      <div className="min-h-screen bg-neutral font-sans text-gray-900 flex flex-col">
        <Navbar />
        <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/jadwal-sholat" element={<PrayerTimesPage />} />
                <Route path="/hadits" element={<HadithPage />} />
                <Route path="/surah/:number" element={<SurahDetail />} />
                <Route path="/tafsir/:number" element={<TafsirDetail />} />
                <Route path="/search" element={<SearchPage />} />
            </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
};

export default App;
