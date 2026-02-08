
import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight, Mail } from 'lucide-react';

const MEETING_LINK = 'https://cal.com/mayank-pal-tsvp3d/30min';

interface NavbarProps {
  scrolled: boolean;
  onHomeClick?: () => void;
  onSectionClick?: (sectionId: string) => void;
  onContactClick?: () => void;
  onContactFormClick?: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ scrolled, onHomeClick, onSectionClick, onContactClick, onContactFormClick }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [scrollProgress, setScrollProgress] = useState(0);

  const navLinks = [
    { name: 'About', id: 'about' },
    { name: 'Services', id: 'services' },
    { name: 'Process', id: 'process' },
    { name: 'Portfolio', id: 'portfolio' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = totalHeight > 0 ? (window.scrollY / totalHeight) * 100 : 0;
      setScrollProgress(progress);

      const sections = ['home', 'about', 'services', 'process', 'portfolio'];
      for (const section of [...sections].reverse()) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 150) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isMobileMenuOpen]);

  const handleLogoClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    if (onHomeClick) onHomeClick();
    setActiveSection('home');
  };

  const handleNavInteraction = (e: React.MouseEvent, sectionId?: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    
    if (sectionId === 'contact') {
      window.location.href = MEETING_LINK;
    } else if (sectionId && onSectionClick) {
      onSectionClick(sectionId);
    } else if (onHomeClick) {
      onHomeClick();
    }
  };

  return (
    <>
      <nav 
        className={`fixed top-0 left-0 w-full z-[100] transition-all duration-500 ${
          scrolled || isMobileMenuOpen
            ? 'bg-black/90 backdrop-blur-xl border-b border-white/5 py-4' 
            : 'bg-transparent py-8'
        }`}
      >
        <div className="container mx-auto px-6 lg:px-12 flex justify-between items-center relative z-[101]">
          {/* Logo */}
          <a 
            href="#home" 
            onClick={handleLogoClick}
            className="flex items-center space-x-3 group no-underline"
          >
            <div className="w-10 h-10 rounded-full border-2 border-white flex items-center justify-center font-bold text-lg transition-all duration-500 group-hover:scale-105 group-hover:rotate-12 bg-black text-white">
              M
            </div>
            <span className="font-bold text-xl tracking-tight text-white no-underline">
              MarkMint
            </span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            <ul className="flex items-center space-x-8 list-none m-0 p-0">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a 
                    href={`#${link.id}`} 
                    onClick={(e) => handleNavInteraction(e, link.id)}
                    className={`relative text-[10px] font-bold uppercase tracking-[0.2em] transition-all duration-300 py-2 flex items-center space-x-2 group no-underline ${
                      activeSection === link.id ? 'text-white' : 'text-gray-400 hover:text-white'
                    }`}
                  >
                    <span>{link.name}</span>
                    <span className={`absolute bottom-0 left-0 h-0.5 transition-all duration-500 bg-white ${
                      activeSection === link.id ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}></span>
                  </a>
                </li>
              ))}
            </ul>
            
            <div className="flex items-center space-x-4">
              <button 
                onClick={onContactFormClick}
                className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 hover:border-white transition-all text-white/70 hover:text-white"
                title="Contact Form"
              >
                <Mail className="w-4 h-4" />
              </button>
              
              <a 
                href={MEETING_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center bg-white text-black h-10 px-8 rounded-full font-bold text-[10px] uppercase tracking-[0.3em] hover:bg-gray-200 transition-all shadow-xl no-underline"
              >
                Let's Talk
              </a>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="lg:hidden w-12 h-12 flex items-center justify-center text-white relative z-[102] transition-transform active:scale-90"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle Menu"
          >
            {isMobileMenuOpen ? (
              <X className="w-7 h-7" />
            ) : (
              <div className="flex flex-col space-y-1.5 items-end">
                <span className="w-8 h-[2px] bg-white rounded-full"></span>
                <span className="w-5 h-[2px] bg-white rounded-full"></span>
              </div>
            )}
          </button>
        </div>

        {/* Scroll Progress Bar */}
        <div 
          className="absolute bottom-0 left-0 h-[1.5px] transition-all duration-150 bg-white/40 z-[102]"
          style={{ width: `${scrollProgress}%` }}
        />
      </nav>

      {/* Mobile Menu Overlay */}
      <div 
        className={`fixed inset-0 z-[90] bg-black transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isMobileMenuOpen ? 'opacity-100 pointer-events-auto translate-y-0' : 'opacity-0 pointer-events-none -translate-y-full'
        }`}
      >
        {/* Subtle Background Elements */}
        <div className="absolute top-1/4 -left-20 w-[400px] h-[400px] bg-white/[0.02] blur-[100px] rounded-full pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-[300px] h-[300px] bg-white/[0.01] blur-[80px] rounded-full pointer-events-none" />

        <div className="h-full flex flex-col pt-40 pb-16 px-8 container mx-auto">
          {/* Main Navigation Links */}
          <div className="flex-1 flex flex-col space-y-2">
            {navLinks.map((link, idx) => (
              <div 
                key={link.name}
                className={`transition-all duration-700 transform ${
                  isMobileMenuOpen ? 'translate-x-0 opacity-100' : '-translate-x-10 opacity-0'
                }`}
                style={{ transitionDelay: `${idx * 75}ms` }}
              >
                <a 
                  href={`#${link.id}`} 
                  onClick={(e) => handleNavInteraction(e, link.id)}
                  className="flex items-center py-4 no-underline group"
                >
                  <span className={`text-5xl md:text-8xl font-serif tracking-tighter transition-all duration-500 ${
                    activeSection === link.id ? 'text-white italic' : 'text-white/30 group-hover:text-white'
                  }`}>
                    {link.name}
                  </span>
                </a>
              </div>
            ))}
          </div>

          {/* Mobile Footer & Contact Button */}
          <div className={`mt-auto space-y-12 transition-all duration-1000 delay-300 ${
            isMobileMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            <div className="flex flex-col space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <a 
                  href={MEETING_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-white text-black h-12 rounded-full font-bold text-[12px] uppercase tracking-[0.4em] flex items-center justify-center space-x-3 hover:bg-gray-200 active:scale-95 transition-all shadow-2xl no-underline"
                >
                  <span>Let's Talk</span>
                  <ArrowRight className="w-4 h-4" />
                </a>

                <button 
                  onClick={onContactFormClick}
                  className="w-full border border-white/10 bg-black/40 backdrop-blur-xl text-white h-12 rounded-full font-bold text-[12px] uppercase tracking-[0.4em] flex items-center justify-center space-x-3 hover:bg-white/5 active:scale-95 transition-all shadow-2xl"
                >
                  <Mail className="w-4 h-4" />
                  <span>Contact Form</span>
                </button>
              </div>
              
              <div className="flex flex-col space-y-2 pt-4 border-t border-white/5">
                <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-white/20">General Inquiry</span>
                <a href="mailto:me.mayank.pal@gmail.com" className="text-sm font-light text-white/60 hover:text-white transition-colors no-underline">
                  me.mayank.pal@gmail.com
                </a>
              </div>
            </div>

            <div className="flex justify-between items-center">
              <p className="text-[9px] font-bold uppercase tracking-[0.4em] text-white/10">
                MarkMint Agency
              </p>
              <p className="text-[9px] font-bold uppercase tracking-[0.4em] text-white/10">
                © 2026
              </p>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400;1,700&display=swap');
        .font-serif {
          font-family: 'Playfair Display', serif;
        }
      `}</style>
    </>
  );
};

export default Navbar;
