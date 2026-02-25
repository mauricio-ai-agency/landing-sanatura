import React from 'react';
import HeroSection from './components/HeroSection';
import BeneficiosYBonos from './components/BeneficiosYBonos';
import CierreYGarantia from './components/CierreYGarantia';

function App() {
  return (
    <div className="font-sans antialiased text-slate-900 bg-slate-50 min-h-screen flex flex-col">
      <HeroSection />
      <BeneficiosYBonos />
      <CierreYGarantia />
    </div>
  );
}

export default App;
