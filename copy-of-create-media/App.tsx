import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { WorkGrid } from './components/WorkGrid';
import { TeamSection } from './components/TeamSection';
import { ConceptGenerator } from './components/ConceptGenerator';
import { Footer } from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-cm-paper text-cm-green selection:bg-cm-yellow selection:text-black">
      <Navbar />
      <main>
        <Hero />
        <WorkGrid />
        <TeamSection />
        <ConceptGenerator />
      </main>
      <Footer />
    </div>
  );
};

export default App;