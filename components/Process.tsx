
import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const MEETING_LINK = 'https://cal.com/mayank-pal-tsvp3d/30min';

interface ProcessProps {
  onContactClick?: () => void;
}

const Process: React.FC<ProcessProps> = ({ onContactClick }) => {
  const [activeTab, setActiveTab] = useState<number>(3); 

  const steps = [
    {
      title: "Research",
      description: "We dive deep into your industry, audience, and competitors to build a solid foundation."
    },
    {
      title: "Strategy",
      description: "Our strategists map out a comprehensive plan to achieve your specific business goals."
    },
    {
      title: "Design",
      description: "We craft stunning visuals and intuitive user interfaces that bring your vision to life."
    },
    {
      title: "Build",
      description: "We bring designs to life with clean, performant code. Using the latest technologies, we ensure your digital presence is as powerful as it is beautiful."
    }
  ];

  return (
    <div className="py-24 bg-[#0a0a0a]">
      <div className="container mx-auto px-6 lg:px-12">
        <span className="text-[10px] font-bold tracking-[0.4em] uppercase text-gray-500 mb-12 block">How We Work</span>
        
        <div className="flex flex-col lg:flex-row gap-16">
          <div className="lg:w-1/2 flex flex-col justify-between">
            <div className="space-y-4">
              {steps.map((step, idx) => (
                <div key={idx} className="border-b border-white/10 py-6 first:pt-0">
                  <button 
                    onClick={() => setActiveTab(idx)}
                    className="w-full flex justify-between items-center text-left group"
                  >
                    <span className={`text-4xl md:text-5xl font-light transition-colors ${activeTab === idx ? 'text-white' : 'text-gray-600 group-hover:text-white font-serif italic'}`}>
                      {step.title}
                    </span>
                    {activeTab === idx ? <Minus className="w-6 h-6 text-white" /> : <Plus className="w-6 h-6 text-gray-600" />}
                  </button>
                  
                  {activeTab === idx && (
                    <div className="mt-6 animate-in fade-in slide-in-from-top-2 duration-300">
                      <p className="text-gray-400 leading-relaxed max-w-md font-light">
                        {step.description}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-12">
              <a 
                href={MEETING_LINK}
                className="inline-flex items-center justify-center bg-white text-black h-12 px-10 rounded-full font-bold text-[10px] uppercase tracking-[0.3em] hover:bg-gray-200 hover:scale-105 active:scale-95 transition-all shadow-2xl shadow-white/5 no-underline"
              >
                TALK WITH US!
              </a>
            </div>
          </div>

          <div className="lg:w-1/2">
            <div className="rounded-3xl overflow-hidden shadow-2xl border border-white/5">
              <img 
                src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=2070" 
                alt="Strategy session" 
                className="w-full h-[400px] object-cover opacity-80"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Process;
