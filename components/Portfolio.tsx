
import React from 'react';
import { ArrowUpRight } from 'lucide-react';

interface PortfolioProps {
  onAllWorkClick?: () => void;
}

const Portfolio: React.FC<PortfolioProps> = ({ onAllWorkClick }) => {
  const projects = [
    {
      title: "MarkMint - Restaurant Branding",
      image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=1000",
      large: true
    },
    {
      title: "Walk Your Store",
      url: "https://walk-your-story-shoe-store.vercel.app/",
      bgColor: "bg-[#141414]"
    },
    {
      title: "Vervedent Dentistry",
      url: "https://vervedent-dentistry.vercel.app/",
      image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=1000",
    },
    {
      title: "Quantedge Trading",
      url: "https://trading-system-nu.vercel.app/",
      image: "https://res.cloudinary.com/dkxe8h4cs/image/upload/v1768551358/Gemini_Generated_Image_6s42eq6s42eq6s4_lloh2i.jpg",
    },
    {
      title: "Financial Core Pro",
      url: "https://financial-dashboard-pro-rho.vercel.app/#/dashboard",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1000",
    }
  ];

  return (
    <div className="py-24 bg-black">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row gap-8 items-end mb-16">
          <div className="lg:w-1/2">
             <div className="relative rounded-3xl overflow-hidden group h-[400px] border border-white/5">
                <img src={projects[0].image} className="w-full h-full object-cover grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700" alt="" />
                <div className="absolute inset-0 bg-black/60 flex items-center justify-center text-center p-8">
                  <div className="text-white">
                    <h3 className="text-4xl md:text-6xl font-serif mb-2 tracking-tighter">MarkMint</h3>
                    <p className="text-xs uppercase tracking-[0.2em] max-w-xs mx-auto opacity-80">
                      IT IS A LONG ESTABLISHED FACT THAT A READER WILL BE DISTRACTED BY THE READABLE CONTENT.
                    </p>
                    <button className="mt-8 border-b border-white text-xs py-1 hover:opacity-70">VIEW BRANDING</button>
                  </div>
                </div>
             </div>
          </div>
          <div className="lg:w-1/2">
            <h2 className="text-2xl md:text-3xl leading-relaxed font-light text-white">
              Experience a diverse range of projects we've brought to life. Each piece represents our dedication to creativity, innovation, and meticulous craftsmanship.
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div 
            onClick={onAllWorkClick}
            className="bg-[#111111] rounded-3xl p-12 flex flex-col justify-end min-h-[300px] text-white border border-white/5 hover:bg-[#1A1A1A] transition-colors group cursor-pointer"
          >
            <div className="flex justify-between items-end">
              <span className="text-2xl font-light">All Work</span>
              <ArrowUpRight className="w-8 h-8 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </div>
          </div>

          <a 
            href={projects[1].url} 
            target="_blank" 
            rel="noopener noreferrer"
            className={`${projects[1].bgColor} rounded-3xl p-12 flex items-center justify-center min-h-[300px] group cursor-pointer overflow-hidden relative border border-white/5 no-underline`}
          >
             <div className="text-center z-10 text-white">
                <div className="text-4xl font-serif mb-2 italic">W</div>
                <div className="text-[10px] tracking-[0.4em] font-bold uppercase">Walk Your Store</div>
                <div className="mt-4 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-2 group-hover:translate-y-0">
                  <span className="text-[8px] tracking-widest border-b border-white/40 pb-1">VISIT STORE</span>
                </div>
             </div>
             <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
             <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors"></div>
          </a>

          <a 
            href={projects[2].url} 
            target="_blank" 
            rel="noopener noreferrer"
            className="relative rounded-3xl overflow-hidden min-h-[300px] lg:col-span-1 group cursor-pointer border border-white/5 no-underline block"
          >
            <img src={projects[2].image} className="absolute inset-0 w-full h-full object-cover opacity-40 transition-transform duration-1000 group-hover:scale-110 group-hover:opacity-60 saturate-[1.2]" alt="" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent flex items-center justify-center text-center p-8">
              <div className="text-white">
                <p className="text-[10px] font-bold tracking-[0.6em] mb-4 text-emerald-500 uppercase">Healthcare</p>
                <h4 className="text-3xl font-serif italic mb-8 tracking-tighter">Vervedent Dentistry</h4>
                <div className="inline-flex items-center space-x-3 border border-white/20 px-6 py-2 rounded-full text-[9px] font-bold uppercase tracking-[0.3em] group-hover:bg-white group-hover:text-black transition-all">
                  <span>Visit Patient Portal</span>
                  <ArrowUpRight className="w-3 h-3" />
                </div>
              </div>
            </div>
          </a>

          <a 
            href={projects[3].url} 
            target="_blank" 
            rel="noopener noreferrer"
            className="rounded-3xl overflow-hidden h-[300px] border border-white/5 relative group cursor-pointer no-underline block bg-[#050505]"
          >
            <img src={projects[3].image} className="w-full h-full object-cover opacity-40 group-hover:opacity-100 transition-all duration-1000 group-hover:scale-110 saturate-[1.1]" alt="Quantedge Trading Interface" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent flex flex-col justify-end p-8">
               <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                 <p className="text-[10px] font-bold tracking-[0.6em] text-emerald-500/80 mb-2 uppercase">Quantedge Trading</p>
                 <h4 className="text-3xl font-serif italic text-white leading-tight">Fintech System</h4>
               </div>
               <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center shadow-2xl">
                     <ArrowUpRight className="w-5 h-5" />
                  </div>
               </div>
            </div>
            {/* Overlay glow */}
            <div className="absolute inset-0 bg-emerald-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
          </a>

          <a 
            href={projects[4].url} 
            target="_blank" 
            rel="noopener noreferrer"
            className="rounded-3xl overflow-hidden h-[300px] border border-white/5 relative group cursor-pointer no-underline block"
          >
             <img src={projects[4].image} className="w-full h-full object-cover opacity-60 hover:opacity-100 transition-all duration-1000 group-hover:scale-105" alt="" />
             <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                <div className="text-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <h4 className="text-white font-serif italic text-2xl tracking-tight">Financial Core</h4>
                  <p className="text-[9px] uppercase tracking-[0.3em] text-white/60">Fintech Platform</p>
                </div>
             </div>
          </a>
        </div>
      </div>
    </div>
  );
};

export default Portfolio;
