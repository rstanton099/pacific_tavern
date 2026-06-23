import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import Home from './pages/Home';
import Menus from './pages/Menus';
import WhatsOn from './pages/WhatsOn';
import Visit from './pages/Visit';

function AppContent() {
  const location = useLocation();

  useEffect(() => {
    const pageTitles = {
      '/': 'Pacific Tavern — Fire • Land • Sea',
      '/menus': 'Pacific Tavern — Menus',
      '/whats-on': "Pacific Tavern — What's On",
      '/visit': 'Pacific Tavern — Visit Us',
    };
    document.title = pageTitles[location.pathname] || 'Pacific Tavern';
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-pacific-sand">
      <Navigation />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/menus" element={<Menus />} />
          <Route path="/whats-on" element={<WhatsOn />} />
          <Route path="/visit" element={<Visit />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
