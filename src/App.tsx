import React from 'react';
import { StoreProvider, useStore } from './context/StoreContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { SatelliteMapStrip } from './components/SatelliteMapStrip';
import { PlaceholderEditorDrawer } from './components/PlaceholderEditorDrawer';
import { HomePage } from './pages/HomePage';
import { MenuPage } from './pages/MenuPage';
import { GalleryPage } from './pages/GalleryPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';

const AppShell: React.FC = () => {
  const { activePage } = useStore();

  const renderPage = () => {
    switch (activePage) {
      case 'menu':
        return <MenuPage />;
      case 'gallery':
        return <GalleryPage />;
      case 'about':
        return <AboutPage />;
      case 'contact':
        return <ContactPage />;
      case 'home':
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main id="main-content" className="flex-1">
        {renderPage()}
      </main>
      {/* Embed zoomed-in Satellite View Google Map strip on all non-Contact pages (Contact shows full-width map directly) */}
      {activePage !== 'contact' && <SatelliteMapStrip variant="strip" />}
      <Footer />
      <PlaceholderEditorDrawer />
    </div>
  );
};

export default function App() {
  return (
    <StoreProvider>
      <AppShell />
    </StoreProvider>
  );
}
