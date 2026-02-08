
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Expertise from './components/Expertise';
import Process from './components/Process';
import Portfolio from './components/Portfolio';
import WorkGallery from './components/WorkGallery';
import CTA from './components/CTA';
import Footer from './components/Footer';
import PrivacyPolicy from './components/PrivacyPolicy';
import TermsOfService from './components/TermsOfService';
import ServiceDetail from './components/ServiceDetail';
import AboutDetail from './components/AboutDetail';
import Contact from './components/Contact';
import AIConsultant from './components/AIConsultant';
import { Service } from './types';

export type Page = 'home' | 'privacy' | 'terms' | 'service-detail' | 'contact' | 'about-page' | 'work-gallery';

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  const MEETING_LINK = 'https://cal.com/mayank-pal-tsvp3d/30min';

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigateTo = (page: Page) => {
    setCurrentPage(page);
    if (page !== 'service-detail') {
      setSelectedService(null);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSectionNavigate = (sectionId: string) => {
    if (currentPage !== 'home') {
      setCurrentPage('home');
      setSelectedService(null);
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const handleServiceSelect = (service: Service) => {
    setSelectedService(service);
    setCurrentPage('service-detail');
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleBookMeeting = () => {
    window.open(MEETING_LINK, '_blank');
  };

  const handleContactFormClick = () => {
    navigateTo('contact');
  };

  const handleAboutClick = () => navigateTo('about-page');
  const handleAllWorkClick = () => navigateTo('work-gallery');

  // We hide the main navbar on sub-pages to prevent overlap with their local back buttons
  const isSubPage = ['service-detail', 'about-page', 'contact', 'privacy', 'terms', 'work-gallery'].includes(currentPage);

  return (
    <div className="min-h-screen bg-black text-white selection:bg-orange-500/30">
      {!isSubPage && (
        <Navbar 
          scrolled={scrolled} 
          onHomeClick={() => navigateTo('home')} 
          onSectionClick={handleSectionNavigate}
          onContactClick={handleBookMeeting}
          onContactFormClick={handleContactFormClick}
        />
      )}
      
      <main className="animate-in fade-in duration-700 relative z-0">
        {currentPage === 'home' && (
          <>
            <section id="home" className="scroll-mt-24">
              <Hero onContactClick={handleBookMeeting} />
            </section>
            
            <section id="about" className="scroll-mt-24">
              <About onOurStoryClick={handleAboutClick} />
            </section>

            <section id="services" className="scroll-mt-24">
              <Expertise onServiceClick={handleServiceSelect} />
            </section>

            <section id="process" className="scroll-mt-24">
              <Process onContactClick={handleBookMeeting} />
            </section>

            <section id="portfolio" className="scroll-mt-24">
              <Portfolio onAllWorkClick={handleAllWorkClick} />
            </section>
          </>
        )}

        {currentPage === 'about-page' && (
          <AboutDetail onBack={() => navigateTo('home')} onContactClick={handleBookMeeting} />
        )}

        {currentPage === 'service-detail' && selectedService && (
          <ServiceDetail 
            service={selectedService} 
            onBack={() => navigateTo('home')} 
            onContactClick={handleBookMeeting}
          />
        )}

        {currentPage === 'work-gallery' && (
          <WorkGallery onBack={() => navigateTo('home')} />
        )}

        {currentPage === 'contact' && (
          <Contact onBack={() => navigateTo('home')} />
        )}

        {currentPage === 'privacy' && <PrivacyPolicy onBack={() => navigateTo('home')} />}
        {currentPage === 'terms' && <TermsOfService onBack={() => navigateTo('home')} />}

        {currentPage !== 'contact' && (
          <CTA 
            onContactClick={handleBookMeeting} 
            onContactFormClick={handleContactFormClick} 
          />
        )}
      </main>

      {/* AI Project Consultant available throughout the experience */}
      <AIConsultant />

      <Footer onNavigate={navigateTo} />
    </div>
  );
};

export default App;
