import React, { useState } from 'react';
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
import { useTheme } from './hooks/useTheme';
import { useKonami } from './hooks/useKonami';

export const App: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const [terminalOpen, setTerminalOpen] = useState(false);

  // Hook for Konami Code easter egg detection
  useKonami(() => {
    setTerminalOpen(true);
  });

  return (
    <div className="min-h-screen bg-black text-white relative transition-colors duration-200 selection:bg-[#1ed760] selection:text-black">
      
      {/* 8-Second Cinematic Looping Background Video Engine */}
      <BackgroundVideo />

      {/* Sticky Top Navbar */}
      <Navbar 
        theme={theme} 
        toggleTheme={toggleTheme} 
        onOpenTerminal={() => setTerminalOpen(true)} 
      />

      {/* Main Page Content Flow */}
      <main className="relative z-10">
        <Hero />
        <ProductShowcase />
        <Architecture />
        <FeatureGrid />
        <HonestComparison />
        <Pricing />
      </main>

      {/* Footer */}
      <Footer onOpenTerminal={() => setTerminalOpen(true)} />

      {/* Secret Bonus Easter Egg CRT Terminal Overlay */}
      <EasterEggTerminal 
        isOpen={terminalOpen} 
        onClose={() => setTerminalOpen(false)} 
      />

    </div>
  );
};

export default App;
