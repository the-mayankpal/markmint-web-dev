
import React from 'react';

interface AboutProps {
  onOurStoryClick?: () => void;
}

const About: React.FC<AboutProps> = ({ onOurStoryClick }) => {
  return (
    <div className="py-24 bg-[#050505]">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row gap-16 items-start mb-20">
          <div className="lg:w-1/3">
            <h2 className="text-4xl md:text-5xl font-medium text-white">About MarkMint</h2>
          </div>
          <div className="lg:w-2/3">
            <p className="text-gray-400 text-base md:text-lg leading-relaxed mb-8">
              At MarkMint, we believe that great design is not just about aesthetics — it's about creating experiences that resonate with your audience and drive meaningful results. As a leading web design agency, we specialize in crafting custom websites that are not only visually compelling but also strategically designed to meet your business goals.
            </p>
            <button 
              onClick={onOurStoryClick}
              className="border border-white/20 px-10 py-3 rounded-full text-xs font-bold uppercase tracking-[0.2em] text-white hover:bg-white hover:text-black transition-all"
            >
              Our Story
            </button>
          </div>
        </div>

        <div className="relative rounded-3xl overflow-hidden group border border-white/5">
          <img 
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=2070" 
            alt="Our team working" 
            className="w-full h-[320px] object-cover transition-transform duration-700 group-hover:scale-105 opacity-80"
          />
        </div>

        <div className="mt-12 max-w-2xl">
          <h3 className="text-4xl md:text-5xl font-medium leading-tight text-white">
            Transforming Ideas into <span className="italic">Stunning</span> Digital Experiences
          </h3>
        </div>
      </div>
    </div>
  );
};

export default About;