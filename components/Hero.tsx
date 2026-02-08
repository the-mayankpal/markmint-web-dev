
import React from 'react';

const MEETING_LINK = 'https://cal.com/mayank-pal-tsvp3d/30min';

interface HeroProps {
  onContactClick?: () => void;
}

const Hero: React.FC<HeroProps> = ({ onContactClick }) => {
  return (
    <div className="relative h-screen w-full flex items-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center" 
        style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80&w=2070")' }}
      >
        <div className="absolute inset-0 bg-black/60"></div>
      </div>

      <div className="container mx-auto px-6 lg:px-12 relative z-10 pt-20">
        <div className="max-w-4xl">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-light text-white leading-[1.1] mb-8 tracking-tighter">
            Websites That Work, <br />
            <span className="opacity-90">Not Just Look Good.</span>
          </h1>
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mt-12">
            <div>
              <a 
                href={MEETING_LINK}
                className="inline-flex items-center justify-center bg-white text-black h-11 md:h-12 px-10 rounded-full font-bold text-[10px] uppercase tracking-[0.3em] hover:bg-gray-200 transition-all hover:scale-105 active:scale-95 shadow-2xl shadow-white/5 no-underline"
              >
                Get Started
              </a>
            </div>
            
            <div className="max-w-md">
              <p className="text-gray-300 text-sm leading-relaxed font-light opacity-80 italic">
                Websites that load fast, look sharp, and actually do their job. Simple. Slight attitude. Not try hard.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
