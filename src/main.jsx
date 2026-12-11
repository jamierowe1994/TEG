import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';
import Partnership from './pages/Partnership';
import Lettings from './pages/Lettings';
import Lab from './pages/Lab';
import Vacancies from './pages/Vacancies';
import Vacancy from './pages/Vacancy';
import LetsTalk from './pages/LetsTalk';
import { Privacy, Terms } from './pages/Legal';
import ScrollToTop from './lib/ScrollToTop';
import Accept from './components/Accept';
import './index.css';

// Standalone local build. Brand pages / partnership / vacancies get their
// own routes as they're designed; everything else falls back to the home page.
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/about" element={<About />} />
        <Route path="/partnership" element={<Partnership />} />
        <Route path="/partnership/lettings" element={<Lettings />} />
        <Route path="/vacancies" element={<Vacancies />} />
        <Route path="/vacancies/:id" element={<Vacancy />} />
        <Route path="/lets-talk" element={<LetsTalk />} />
        <Route path="/contact" element={<LetsTalk />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/privacy-policy" element={<Privacy />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/lab" element={<Lab />} />
        <Route path="*" element={<Home />} />
      </Routes>
      <Accept />
    </BrowserRouter>
  </React.StrictMode>
);
