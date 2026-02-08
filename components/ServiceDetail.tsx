
import React, { useEffect } from 'react';
import { ArrowLeft, ArrowRight, Sparkles, Zap, Shield, Target, MousePointer2, ExternalLink } from 'lucide-react';
import { Service } from '../types';

interface ServiceDetailProps {
  service: Service;
  onBack: () => void;
  onContactClick?: () => void;
}

const ServiceDetail: React.FC<ServiceDetailProps> = ({ service, onBack, onContactClick }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Visual Assets & Style Mapping
  const serviceContext: Record<string, { image: string; accent: string; sub: string }> = {
    'landing-pages': {
      image: 'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?auto=format&fit=crop&q=80&w=2000', // Modern UI Design workspace
      accent: '#EAF2FF',
      sub: '#DCE8FF'
    },
    'business-websites': {
      image: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80&w=2000', // Minimalist premium office
      accent: '#DFF6EC',
      sub: '#DFF6EC'
    },
    'web-apps': {
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=2000', // Dashboard/Data visualization
      accent: '#0F172A',
      sub: '#CBD5E1'
    },
    'waitlist-systems': {
      image: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&q=80&w=2000', // Launch/Concept/Collaboration
      accent: '#FFEDE4',
      sub: '#FFD8C8'
    },
    'custom-integrations': {
      image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=2000', // Clean code/Software architecture
      accent: '#F3EDE2',
      sub: '#F3EDE2'
    },
    'optimization': {
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=2000', // Analytics/Performance charts
      accent: '#DDF3F2',
      sub: '#1F6F6B'
    }
  };

  const currentStyle = serviceContext[service.id] || {
    image: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80&w=2000',
    accent: '#ffffff',
    sub: '#ffffff'
  };

  return (
    <div className="min-h-screen bg-black text-white selection:bg-white selection:text-black font-inter relative">
      {/* Background Ambience tailored to Service Style */}
      <div 
        className="fixed inset-0 opacity-[0.08] blur-[140px] pointer-events-none -z-10"
        style={{ background: `radial-gradient(circle at center, ${currentStyle.accent} 0%, transparent 70%)` }}
      />
      <div className="fixed inset-0 opacity-[0.02] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')] -z-10" />

      {/* Persistent Navigation */}
      <nav className="fixed top-0 left-0 w-full z-50 p-6 md:p-10 flex justify-between items-center">
        <button 
          onClick={onBack}
          className="group flex items-center space-x-3 px-6 py-3 rounded-full border border-white/10 bg-black/60 backdrop-blur-2xl hover:bg-white hover:text-black transition-all duration-700 active:scale-95 shadow-2xl"
        >
          <div className="w-6 h-6 rounded-full border border-current flex items-center justify-center font-bold text-[10px]">M</div>
          <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
          <span className="text-[10px] font-bold uppercase tracking-[0.4em]">Studio</span>
        </button>

        <button 
          onClick={onContactClick}
          className="hidden md:flex items-center space-x-3 px-8 py-3 rounded-full bg-white text-black font-bold text-[10px] uppercase tracking-[0.4em] hover:bg-gray-200 transition-all active:scale-95 shadow-2xl"
        >
          <span>Start Project</span>
        </button>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-48 pb-20 md:pt-60 md:pb-32 container mx-auto px-6 lg:px-12">
        <div className="max-w-6xl">
          <div className="flex items-center space-x-4 mb-10 animate-in fade-in slide-in-from-bottom-4 duration-1000">
            <Sparkles className="w-4 h-4 text-gray-500" />
            <span className="text-[10px] font-bold uppercase tracking-[0.6em] text-gray-500">Service Architecture</span>
          </div>

          <h1 className="text-5xl md:text-8xl lg:text-[9vw] font-serif leading-[0.9] tracking-tighter mb-16 animate-in fade-in slide-in-from-bottom-8 duration-1000">
            {service.title.split(' ').map((word, i) => (
              <span key={i} className={`block ${i >= 1 ? 'italic opacity-60 md:pl-24' : ''}`}>
                {word}
              </span>
            ))}
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start mt-20">
            <div className="md:col-span-8">
              <p className="text-xl md:text-3xl font-light text-gray-400 leading-tight animate-in fade-in slide-in-from-bottom-12 duration-1000 max-w-3xl">
                {service.description}
              </p>
            </div>
            <div className="md:col-span-4 flex flex-col md:items-end">
              <div className="text-left md:text-right">
                <span className="text-[11px] font-bold uppercase tracking-[0.4em] text-gray-600 block mb-6">Expertise Tier</span>
                <div className="flex flex-wrap md:justify-end gap-3">
                  {['Premium', 'Scalable'].map((tag) => (
                    <span 
                      key={tag} 
                      className="px-5 py-2 rounded-full border border-white/10 text-[9px] font-bold uppercase tracking-widest text-gray-400 bg-white/[0.02]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Hero Image Block - RELEVANT & VIBRANT */}
      <section className="relative px-6 lg:px-12 mx-auto max-w-[1920px]">
        <div className="relative h-[50vh] md:h-[75vh] w-full overflow-hidden rounded-[40px] md:rounded-[60px] border border-white/5 bg-[#111] shadow-2xl">
          <img 
            src={currentStyle.image} 
            alt={service.title}
            className="w-full h-full object-cover transition-all duration-[3000ms] hover:scale-110 saturate-[1.2] opacity-80"
            onLoad={(e) => (e.currentTarget.style.opacity = '0.9')}
          />
          {/* Subtle Overlay Gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/20" />
          
          {/* Floating Label */}
          <div className="absolute bottom-10 left-10 md:bottom-16 md:left-16 flex items-center space-x-4 bg-black/40 backdrop-blur-xl border border-white/10 px-6 py-3 rounded-full">
            <div className="w-2 h-2 rounded-full bg-white animate-pulse" />
            <span className="text-[9px] font-bold uppercase tracking-[0.4em]">Visual Reference</span>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-32 md:py-52 bg-black relative">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 md:gap-32">
            
            {/* The Strategy Area */}
            <div className="lg:col-span-5 space-y-16">
              <div className="space-y-8">
                <div className="inline-block px-4 py-1.5 rounded-full border border-white/5 bg-white/[0.02]">
                  <h2 className="text-[10px] font-bold uppercase tracking-[0.6em] text-gray-500">Methodology</h2>
                </div>
                <h3 className="text-4xl md:text-6xl font-serif italic text-white/90 leading-tight">
                  The Blueprint for <br />
                  <span className="text-gray-500 not-italic">Dominance.</span>
                </h3>
              </div>
              
              <p className="text-lg md:text-xl text-gray-400 font-light leading-relaxed">
                {service.detailedDescription}
              </p>
              
              <div className="pt-8 space-y-12">
                {[
                  { icon: <Target className="w-5 h-5" />, label: "Precision Mapping", text: "We align every creative choice with your unique business trajectory." },
                  { icon: <Zap className="w-5 h-5" />, label: "Peak Performance", text: "Architecture designed to withstand massive traffic and high-intent engagement." }
                ].map((item, i) => (
                  <div key={i} className="flex items-start space-x-8 group">
                    <div className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center shrink-0 group-hover:bg-white group-hover:text-black transition-all duration-500">
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="text-[11px] font-bold uppercase tracking-[0.3em] mb-3">{item.label}</h4>
                      <p className="text-sm text-gray-500 font-light leading-relaxed max-w-sm">{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Deliverables Area */}
            <div className="lg:col-span-7">
              <div className="lg:sticky lg:top-40 space-y-16">
                <div className="flex items-center justify-between">
                  <h2 className="text-[10px] font-bold uppercase tracking-[0.6em] text-gray-600">Phase Deliverables</h2>
                  <div className="h-[1px] flex-1 mx-8 bg-white/5" />
                </div>
                
                <div className="divide-y divide-white/5">
                  {service.deliverables.map((item, idx) => (
                    <div key={idx} className="group py-12 flex items-center justify-between transition-all duration-700 hover:px-6 hover:bg-white/[0.01] rounded-3xl">
                      <div className="flex items-center space-x-10">
                        <span className="text-sm font-serif italic text-gray-700 group-hover:text-white transition-colors">0{idx + 1}</span>
                        <h4 className="text-2xl md:text-4xl font-light text-white/60 group-hover:text-white transition-all duration-500 tracking-tight">
                          {item}
                        </h4>
                      </div>
                      <div className="w-12 h-12 rounded-full border border-white/5 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-700 translate-x-4 group-hover:translate-x-0">
                        <ArrowRight className="w-4 h-4" />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="pt-10 flex items-center space-x-4">
                  <div className="w-2 h-2 rounded-full bg-emerald-500" />
                  <p className="text-xs text-gray-600 font-medium tracking-wide">
                    Ready for rapid deployment and scaling.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA Hook */}
      <section className="py-32 bg-[#050505] border-t border-white/5">
        <div className="container mx-auto px-6 lg:px-12 text-center">
          <div className="max-w-4xl mx-auto space-y-12">
            <h2 className="text-3xl md:text-5xl font-serif leading-tight">
              Let's integrate this <br />
              <span className="italic text-gray-500">into your brand ecosystem.</span>
            </h2>
            <button 
              onClick={onContactClick}
              className="inline-flex items-center space-x-6 px-12 py-5 rounded-full bg-white text-black font-bold text-xs uppercase tracking-[0.4em] hover:scale-105 transition-all shadow-2xl"
            >
              <span>Initiate Conversation</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400;1,700&display=swap');
        .font-serif {
          font-family: 'Playfair Display', serif;
        }
      `}</style>
    </div>
  );
};

export default ServiceDetail;
