
import React, { useEffect } from 'react';
import { ArrowLeft, ArrowUpRight, Sparkles } from 'lucide-react';

interface WorkGalleryProps {
  onBack: () => void;
}

const WorkGallery: React.FC<WorkGalleryProps> = ({ onBack }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const projects = [
    {
      title: "MarkMint Identity",
      category: "Branding",
      image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=1000",
      description: "A comprehensive restaurant branding system designed for the modern culinary landscape.",
      url: "#"
    },
    {
      title: "Walk Your Store",
      category: "E-Commerce",
      image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&q=80&w=1000",
      description: "Direct-to-consumer shoe store experience with a focus on narrative and quality.",
      url: "https://walk-your-story-shoe-store.vercel.app/"
    },
    {
      title: "Fitnix Transform",
      category: "Wellness Tech",
      image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80&w=1000",
      description: "A high-performance fitness platform focused on the mind-muscle connection and athletic growth.",
      url: "https://fitnix-transform-mind-muscle.vercel.app/"
    },
    {
      title: "Financial Core Pro",
      category: "Fintech SaaS",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1000",
      description: "Advanced analytics and real-time data visualization for modern financial oversight and asset management.",
      url: "https://financial-dashboard-pro-rho.vercel.app/#/dashboard"
    },
    {
      title: "Hook Creative",
      category: "Social Agency",
      image: "https://images.unsplash.com/photo-1611162616475-46b635cb6868?auto=format&fit=crop&q=80&w=1000",
      description: "Strategic social media management and high-conversion content creation for modern lifestyle brands.",
      url: "https://hook-agency-kappa.vercel.app/"
    },
    {
      title: "Vervedent Dentistry",
      category: "Healthcare",
      image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=1000",
      description: "Modern dental care experience with a focus on patient-centric digital touchpoints and elite aesthetics.",
      url: "https://vervedent-dentistry.vercel.app/"
    },
    {
      title: "GTA Design Studio",
      category: "Web Agency",
      image: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&q=80&w=1000",
      description: "A bold, urban portfolio site for a creative studio based in the heart of the city.",
      url: "https://gta-portfolio-two.vercel.app/"
    },
    {
      title: "Quantedge Trading",
      category: "Fintech",
      image: "https://res.cloudinary.com/dkxe8h4cs/image/upload/v1768551358/Gemini_Generated_Image_6s42eq6s42eq6s4_lloh2i.jpg",
      description: "High-performance trading dashboard built for data accuracy and visual clarity.",
      url: "https://trading-system-nu.vercel.app/"
    },
    {
      title: "Horizon Learning",
      category: "EdTech",
      image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&q=80&w=1000",
      description: "Interactive educational platform designed for immersive virtual classroom experiences and skill development.",
      url: "https://learningtrywithme.vercel.app/?refresh=1"
    },
    {
      title: "EduX",
      category: "Waitlist Experience",
      image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&q=80&w=1000",
      description: "A high-conversion waitlist landing page designed to capture early-stage leads and build community for a premium course platform.",
      url: "https://stuffcheck.vercel.app/"
    },
    {
      title: "XYZ Virtual Atelier",
      category: "Retail Tech",
      image: "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&q=80&w=1000",
      description: "Cutting-edge virtual try-on technology for the next generation of high-end digital e-commerce.",
      url: "https://xyztryon-liart.vercel.app/"
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white selection:bg-white selection:text-black font-inter relative">
      {/* Background Ambience */}
      <div className="fixed inset-0 opacity-[0.03] blur-[160px] pointer-events-none -z-10 bg-white" />
      <div className="fixed inset-0 opacity-[0.02] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')] -z-10" />

      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full z-50 p-6 md:p-10 flex justify-between items-center pointer-events-none">
        <button 
          onClick={onBack}
          className="pointer-events-auto group flex items-center space-x-3 px-6 py-3 rounded-full border border-white/10 bg-black/40 backdrop-blur-2xl hover:bg-white hover:text-black transition-all duration-700 active:scale-95 shadow-2xl"
        >
          <div className="w-6 h-6 rounded-full border border-current flex items-center justify-center font-bold text-[10px]">M</div>
          <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
          <span className="text-[10px] font-bold uppercase tracking-[0.4em]">Return to Studio</span>
        </button>
      </nav>

      {/* Header Section */}
      <section className="relative pt-48 pb-24 md:pt-64 md:pb-40 container mx-auto px-6 lg:px-12">
        <div className="max-w-6xl">
          <div className="flex items-center space-x-4 mb-12 animate-in fade-in slide-in-from-bottom-4 duration-1000">
            <Sparkles className="w-4 h-4 text-gray-500" />
            <span className="text-[10px] font-bold uppercase tracking-[0.6em] text-gray-500">The Collection</span>
          </div>

          <h1 className="text-[12vw] md:text-[10vw] font-serif leading-[0.8] tracking-tighter mb-16 animate-in fade-in slide-in-from-bottom-8 duration-1000">
            Digital <br />
            <span className="italic text-gray-500">Atelier.</span>
          </h1>

          <div className="max-w-2xl mt-12 animate-in fade-in slide-in-from-bottom-12 duration-1000">
            <p className="text-xl md:text-2xl font-light text-gray-400 leading-relaxed">
              An evolving gallery of our most ambitious projects. From fintech core systems to luxury e-commerce, we redefine digital standards across every industry we touch.
            </p>
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="pb-32 container mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16">
          {projects.map((project, idx) => {
            const isExternal = project.url && project.url.startsWith('http');
            const CardWrapper = isExternal ? 'a' : 'div';
            
            return (
              <CardWrapper
                key={idx}
                href={isExternal ? project.url : undefined}
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noopener noreferrer" : undefined}
                className={`group relative overflow-hidden rounded-3xl animate-in fade-in slide-in-from-bottom-16 duration-1000 block no-underline shadow-2xl`}
                style={{ animationDelay: `${idx * 100}ms`, cursor: project.url !== '#' ? 'pointer' : 'default' }}
              >
                <div className="aspect-[4/5] md:aspect-[16/10] overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover grayscale opacity-40 transition-all duration-[2000ms] group-hover:scale-105 group-hover:grayscale-0 group-hover:opacity-100"
                  />
                </div>
                
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent flex flex-col justify-end p-8 md:p-12">
                  <div className="transform translate-y-6 group-hover:translate-y-0 transition-transform duration-700">
                    <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-white/40 mb-3 block group-hover:text-white transition-colors">
                      {project.category}
                    </span>
                    <h3 className="text-3xl md:text-5xl font-serif italic text-white mb-6 tracking-tighter">
                      {project.title}
                    </h3>
                    <p className="text-gray-400 font-light text-sm md:text-base leading-relaxed max-w-md opacity-0 group-hover:opacity-100 transition-opacity duration-700 delay-100">
                      {project.description}
                    </p>
                  </div>
                  
                  {project.url !== '#' && (
                    <div className="absolute top-12 right-12 opacity-0 group-hover:opacity-100 transition-all duration-700">
                      <div className="w-12 h-12 rounded-full bg-white text-black flex items-center justify-center shadow-2xl scale-50 group-hover:scale-100 transition-transform">
                        <ArrowUpRight className="w-6 h-6" />
                      </div>
                    </div>
                  )}
                </div>

                {/* Selection Glow */}
                <div className="absolute inset-0 border border-white/0 group-hover:border-white/10 transition-colors pointer-events-none rounded-3xl" />
              </CardWrapper>
            );
          })}
        </div>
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

export default WorkGallery;
