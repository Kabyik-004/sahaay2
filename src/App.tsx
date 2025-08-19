import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import ImpactDashboard from './components/ImpactDashboard';
import ResourceMapping from './components/ResourceMapping';
import PartnershipHub from './components/PartnershipHub';
import EducationHub from './components/EducationHub';
import AuthModal from './components/AuthModal';
import Footer from './components/Footer';

function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [showAuthModal, setShowAuthModal] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header 
        activeSection={activeSection} 
        setActiveSection={setActiveSection}
        onAuthClick={() => setShowAuthModal(true)}
      />
      
      {activeSection === 'home' && (
        <>
          <Hero onGetStarted={() => setShowAuthModal(true)} />
          <Features />
          <ImpactDashboard />
        </>
      )}
      
      {activeSection === 'feed' && <ResourceMapping module="feed" />}
      {activeSection === 'empower' && <PartnershipHub />}
      {activeSection === 'edu' && <EducationHub />}
      {activeSection === 'impact' && <ImpactDashboard standalone />}
      
      <Footer />
      
      {showAuthModal && (
        <AuthModal onClose={() => setShowAuthModal(false)} />
      )}
    </div>
  );
}

export default App;