import React, { useState, useEffect } from 'react';
import { PreferencesProvider } from './context/PreferencesContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Plans from './components/Plans';
import Portfolio from './components/Portfolio';
import Methodology from './components/Methodology';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ProjectDetail from './components/ProjectDetail';
import WhatsAppFloat from './components/WhatsAppFloat';
import { getProjectBySlug } from './data/projectsData';

function getSlugFromHash() {
  const hash = window.location.hash || '';
  if (hash.startsWith('#proyecto/')) {
    return hash.replace('#proyecto/', '').trim();
  }
  return null;
}

function App() {
  const [activeProjectSlug, setActiveProjectSlug] = useState(() => getSlugFromHash());

  useEffect(() => {
    const onHashChange = () => {
      setActiveProjectSlug(getSlugFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleSelectProject = (slug) => {
    window.location.hash = `proyecto/${slug}`;
    setActiveProjectSlug(slug);
  };

  const handleBackHome = (targetSection) => {
    if (targetSection) {
      window.location.hash = targetSection.replace('#', '');
    } else {
      window.history.pushState(null, '', window.location.pathname + window.location.search);
    }
    setActiveProjectSlug(null);

    if (targetSection) {
      setTimeout(() => {
        const el = document.querySelector(targetSection);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    }
  };

  const activeProject = activeProjectSlug ? getProjectBySlug(activeProjectSlug) : null;

  return (
    <PreferencesProvider>
      <div style={{ minHeight: '100vh', position: 'relative' }}>
        <Navbar
          onNavigateSection={(href) => {
            if (activeProject) {
              handleBackHome(href);
            }
          }}
        />
        <main>
          {activeProject ? (
            <ProjectDetail project={activeProject} onBack={() => handleBackHome()} />
          ) : (
            <>
              <Hero />
              <Services />
              <Plans />
              <Portfolio onSelectProject={handleSelectProject} />
              <Methodology />
              <About />
              <Contact />
            </>
          )}
        </main>
        <Footer />
        <WhatsAppFloat />
      </div>
    </PreferencesProvider>
  );
}

export default App;
