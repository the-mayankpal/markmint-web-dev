
import React from 'react';
import { ArrowRight, Mail } from 'lucide-react';

const MEETING_LINK = 'https://cal.com/mayank-pal-tsvp3d/30min';

interface CTAProps {
  onContactClick?: () => void;
  onContactFormClick?: () => void;
}

const CTA: React.FC<CTAProps> = ({ onContactClick, onContactFormClick }) => {
  return (
    <section className="relative py-32 md:py-48 bg-black overflow-hidden border-t border-white/5">
      {/* Background Decorative Elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-white/[0.03] blur-[120px] rounded-full -rotate-12 pointer-events-none" />
      
      <div className="container mx-auto px-6 lg:px-12 relative z-10 text-center">
        <div className="max-w-4xl mx-auto">
          <span className="text-[10px] font-bold tracking-[0.6em] uppercase text-gray-500 mb-8 block">Next Steps</span>
          
          <h2 className="text-5xl md:text-8xl font-serif leading-[0.9] tracking-tighter mb-16 text-white">
            Ready to build <br />
            <span className="italic text-gray-500">the future?</span>
          </h2>
          
          <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-6 px-4 md:px-0">
            <a 
              href={MEETING_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full max-w-[280px] group relative flex items-center justify-center space-x-3 bg-white text-black h-11 md:h-14 rounded-full font-bold text-[10px] uppercase tracking-[0.4em] hover:bg-gray-200 transition-all hover:scale-105 active:scale-95 shadow-xl shadow-white/5 no-underline"
            >
              <span>Let's Talk</span>
              <div className="w-5 h-5 rounded-full bg-black flex items-center justify-center transition-transform group-hover:translate-x-1 shrink-0">
                <ArrowRight className="w-3 h-3 text-white" />
              </div>
            </a>
            
            <button 
              onClick={onContactFormClick}
              className="w-full max-w-[280px] group flex items-center justify-center space-x-3 h-11 md:h-14 border border-white/10 rounded-full hover:border-white/20 transition-all bg-white/[0.02] hover:bg-white/[0.05]"
            >
              <Mail className="w-4 h-4 text-gray-400 group-hover:text-white transition-colors" />
              <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-gray-400 group-hover:text-white transition-colors">
                Drop us a message
              </span>
            </button>
          </div>
        </div>
      </div>
      
      {/* Bottom Border Line */}
      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/5 to-transparent" />
      
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400;1,700&display=swap');
        .font-serif {
          font-family: 'Playfair Display', serif;
        }
      `}</style>
    </section>
  );
};

export default CTA;
