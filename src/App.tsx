import React, { useState } from 'react';
import { AuthProvider } from './context/AuthContext';
import { TelemetryProvider, useTelemetry } from './context/TelemetryContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProductShowcase } from './components/ProductShowcase';
import { Architecture } from './components/Architecture';
import { FeatureGrid } from './components/FeatureGrid';
import { HonestComparison } from './components/HonestComparison';
import { Pricing } from './components/Pricing';
import { Footer } from './components/Footer';
import { EasterEggTerminal } from './components/EasterEggTerminal';
import { BackgroundVideo } from './components/BackgroundVideo';
import { AuthModal } from './components/AuthModal';
import { CommandPalette } from './components/CommandPalette';
import { ToastContainer } from './components/Toast';
import { DashboardLayout } from './components/Dashboard/DashboardLayout';
import { useTheme } from './hooks/useTheme';
import { useKonami } from './hooks/useKonami';
import { DashboardTab } from './types/dashboard';

const MainContent: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const { setActiveTab } = useTelemetry();

  const [currentView, setCurrentView] = useState<'landing' | 'dashboard'>('landing');
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);

  // Konami Code listener
  useKonami(() => {
    setTerminalOpen(true);
  });

  const handleNavigateTab = (tab: DashboardTab) => {
    setActiveTab(tab);
    setCurrentView('dashboard');
  };

  return (
    <div className="min-h-screen bg-black text-white relative transition-colors duration-200 selection:bg-[#1ed760] selection:text-black">
      
      {/* 8-Second Cinematic Looping Background Video Engine */}
      {currentView === 'landing' && <BackgroundVideo />}

      {currentView === 'landing' ? (
        <>
          {/* Public Landing Navbar */}
          <Navbar 
            theme={theme} 
            toggleTheme={toggleTheme} 
            onOpenTerminal={() => setTerminalOpen(true)}
            onOpenDashboard={() => setCurrentView('dashboard')}
            onOpenCommandPalette={() => setCommandPaletteOpen(true)}
          />

          {/* Main Public Home Page Sections */}
          <main className="relative z-10">
            <Hero />
            <ProductShowcase />
            <Architecture />
            <FeatureGrid />
            <HonestComparison />
            <Pricing />
          </main>

          {/* Public Footer */}
          <Footer onOpenTerminal={() => setTerminalOpen(true)} />
        </>
      ) : (
        /* Authenticated In-App Software Dashboard */
        <DashboardLayout
          onBackToHome={() => setCurrentView('landing')}
          onOpenCommandPalette={() => setCommandPaletteOpen(true)}
          onOpenTerminal={() => setTerminalOpen(true)}
        />
      )}

      {/* Global Modals, Overlays, and Toast System */}
      <AuthModal />
      
      <CommandPalette
        isOpen={commandPaletteOpen}
        onClose={() => setCommandPaletteOpen(false)}
        onNavigateTab={handleNavigateTab}
        onOpenTerminal={() => setTerminalOpen(true)}
      />

      <EasterEggTerminal 
        isOpen={terminalOpen} 
        onClose={() => setTerminalOpen(false)} 
      />

      <ToastContainer />

    </div>
  );
};

export const App: React.FC = () => {
  return (
    <AuthProvider>
      <TelemetryProvider>
        <MainContent />
      </TelemetryProvider>
    </AuthProvider>
  );
};

export default App;
