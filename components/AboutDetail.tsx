
import React, { useEffect } from 'react';
import { ArrowLeft, Sparkles, Target, Users, Zap, ArrowRight } from 'lucide-react';

interface AboutDetailProps {
  onBack: () => void;
  onContactClick?: () => void;
}

const AboutDetail: React.FC<AboutDetailProps> = ({ onBack, onContactClick }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-black text-white selection:bg-white selection:text-black overflow-x-hidden font-inter relative z-0">
      {/* 
          Hero Section 
          Large padding to safely clear the fixed navbar area.
      */}
      <header className="relative min-h-[80vh] flex flex-col justify-center container mx-auto px-6 lg:px-12 pt-56 pb-20">
        <div className="relative z-10">
          {/* Refined Return Home Button with Brand Logo */}
          <button 
            onClick={onBack}
            className="group mb-16 inline-flex items-center space-x-4 px-8 py-4 rounded-full border border-white/10 bg-white/[0.03] backdrop-blur-2xl hover:bg-white hover:text-black transition-all duration-700 animate-in fade-in slide-in-from-left-8 duration-1000"
          >
            <div className="w-6 h-6 rounded-full border border-current flex items-center justify-center font-bold text-[10px]">M</div>
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            <span className="text-[10px] font-bold uppercase tracking-[0.4em]">Return to Home</span>
          </button>

          <div className="max-w-6xl">
            <span className="text-[11px] font-bold uppercase tracking-[0.6em] text-gray-500 mb-10 block animate-in fade-in slide-in-from-bottom-4 duration-1000">The Legacy of MarkMint</span>
            <h1 className="text-[10vw] md:text-[8vw] font-serif leading-[0.8] tracking-tighter mb-20 animate-in fade-in slide-in-from-bottom-8 duration-1000">
              Architecting <br />
              <span className="italic text-gray-500">Digital Status.</span>
            </h1>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
              <p className="text-xl md:text-2xl font-light text-gray-400 leading-relaxed animate-in fade-in slide-in-from-bottom-12 duration-1000">
                MarkMint is more than an agency. We are a digital atelier dedicated to the craft of prestige. We exist for those who understand that in a crowded digital landscape, the only way to be seen is to be exceptional.
              </p>
            </div>
          </div>
        </div>

        {/* Cinematic Backdrop Glow */}
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-white/[0.02] -z-1 blur-[150px] rounded-full translate-x-1/2 -translate-y-1/2" />
      </header>

      {/* The Philosophy Section - Deep Dark Motif */}
      <section className="py-24 md:py-40 bg-[#050505] border-t border-white/5 relative overflow-hidden z-1">
        <div className="container mx-auto px-6 lg:px-12 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
            <div className="lg:col-span-4">
              <h2 className="text-[10px] font-bold uppercase tracking-[0.5em] text-gray-600 mb-12 lg:sticky lg:top-48">The Atelier Ethos</h2>
            </div>
            <div className="lg:col-span-8 space-y-20 md:space-y-32">
              <div>
                <h3 className="text-3xl md:text-7xl font-light mb-12 leading-tight tracking-tight">
                  Design is the silent <br />
                  <span className="italic text-gray-500">ambassador</span> of your brand.
                </h3>
                <p className="text-lg md:text-xl text-gray-400 font-light leading-relaxed max-w-2xl">
                  We reject the standard. We reject the template. At MarkMint, our process begins with the soul of your company. We distill your essence into a digital medium, ensuring that every interaction whispers quality and every click commands respect.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16">
                {[
                  { icon: <Target className="w-5 h-5" />, title: "Strategy", desc: "We map the digital terrain to ensure every design choice serves a commercial purpose." },
                  { icon: <Zap className="w-5 h-5" />, title: "Precision", desc: "Pixel-perfect engineering that handles scale without sacrificing aesthetics." },
                  { icon: <Users className="w-5 h-5" />, title: "User Intimacy", desc: "Creating interfaces that feel like second nature to your most valued customers." }
                ].map((item, i) => (
                  <div key={i} className="space-y-6 group">
                    <div className="w-14 h-14 rounded-full bg-white/[0.02] flex items-center justify-center border border-white/10 group-hover:border-white/40 transition-colors duration-500">
                      {item.icon}
                    </div>
                    <h4 className="text-base md:text-lg font-bold uppercase tracking-[0.2em]">{item.title}</h4>
                    <p className="text-sm text-gray-500 leading-relaxed font-light">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Redesigned Story Section */}
      <section className="py-24 md:py-40 bg-black relative z-1">
        <div className="container mx-auto px-6 lg:px-12 text-center">
          <div className="max-w-5xl mx-auto">
            <div className="inline-flex items-center justify-center w-12 h-12 md:w-16 md:h-16 rounded-full bg-white/[0.03] border border-white/5 mb-12 md:mb-16">
              <Sparkles className="w-5 h-5 md:w-6 md:h-6 text-white/40" />
            </div>
            
            <h2 className="text-4xl md:text-8xl font-serif font-light tracking-tighter mb-12 md:mb-16 leading-[0.9]">
              We don't just build. <br />
              <span className="italic text-gray-500">We elevate.</span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 text-left mb-16 md:mb-24">
              <p className="text-lg md:text-xl text-gray-400 font-light leading-relaxed">
                Our studio operates as an extension of your own ambition. From initial research through to the final launch, we are relentless in our pursuit of a digital experience that isn't just "good," but legendary. 
              </p>
              <p className="text-lg md:text-xl text-gray-400 font-light leading-relaxed">
                We specialize in high-growth startups and established luxury brands that demand a presence as powerful as their product. We believe that your website should be your greatest competitive advantage.
              </p>
            </div>

            <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-white/10 to-transparent mb-16 md:mb-24" />
            
            <button 
              onClick={onContactClick}
              className="group relative inline-flex items-center space-x-4 md:space-x-10 px-8 py-4 md:px-16 md:py-8 bg-white text-black rounded-full hover:scale-105 transition-all duration-700 shadow-xl overflow-hidden"
            >
              <div className="absolute inset-0 bg-gray-100 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              <span className="relative z-10 text-[9px] md:text-xs font-bold uppercase tracking-[0.3em] md:tracking-[0.5em]">Partner With MarkMint</span>
              <ArrowRight className="relative z-10 w-4 h-4 md:w-5 md:h-5 group-hover:translate-x-3 transition-transform duration-700" />
            </button>
          </div>
        </div>

        {/* Abstract Background Element */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent" />
      </section>

      {/* Spacing for Footer */}
      <div className="h-40 bg-black" />

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400;1,700&display=swap');
        .font-serif {
          font-family: 'Playfair Display', serif;
        }
      `}</style>
    </div>
  );
};

export default AboutDetail;
