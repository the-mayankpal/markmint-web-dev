
import React, { useState, useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';

interface ContactProps {
  onBack?: () => void;
}

const Contact: React.FC<ContactProps> = ({ onBack }) => {
  const [formState, setFormState] = useState<'idle' | 'submitting' | 'success'>('idle');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('submitting');
    setTimeout(() => {
      setFormState('success');
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-black text-white font-inter selection:bg-white/20 flex flex-col items-center">
      {/* 
        The global Navbar from App.tsx handles the logo and main navigation.
        We provide top padding to clear that fixed navbar.
      */}
      <main className="w-full max-w-7xl px-8 md:px-12 pt-40 pb-32 flex flex-col items-center">
        
        {/* Navigation Back Link */}
        <div className="w-full max-w-2xl mb-12 animate-in fade-in slide-in-from-left-4 duration-700">
          <button 
            onClick={onBack}
            className="group flex items-center space-x-2 text-[10px] font-bold uppercase tracking-[0.3em] text-gray-500 hover:text-white transition-all"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            <span>Back to Home</span>
          </button>
        </div>

        <div className="w-full max-w-2xl flex flex-col">
          
          {/* Heading Section - Centered for balance */}
          <div className="mb-16 md:mb-20 animate-in fade-in slide-in-from-top-4 duration-1000">
            <h1 className="text-6xl md:text-8xl font-serif tracking-tight mb-8">
              Contact Us
            </h1>
            <p className="text-gray-400 text-sm md:text-base max-w-md leading-relaxed font-light opacity-80">
              Please feel free to contact us and we will get back to you as soon as we can.
            </p>
          </div>

          {formState === 'success' ? (
            <div className="py-20 animate-in fade-in zoom-in duration-500 text-center md:text-left">
              <h3 className="text-3xl font-serif mb-4 text-white">Message Sent.</h3>
              <p className="text-gray-500 mb-10">We'll be in touch with you shortly.</p>
              <button 
                onClick={() => setFormState('idle')}
                className="text-[10px] font-bold uppercase tracking-[0.3em] border-b border-white/20 pb-1 hover:border-white transition-all text-gray-400"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-12 md:space-y-16 w-full animate-in fade-in slide-in-from-bottom-4 duration-700">
              {/* Name Field */}
              <div className="space-y-4">
                <label className="text-[11px] text-gray-500 font-bold uppercase tracking-[0.3em]">Name</label>
                <input 
                  required
                  type="text"
                  placeholder="Enter your name"
                  className="w-full bg-transparent border-b border-white/10 py-4 outline-none focus:border-white transition-colors text-white font-light placeholder:text-white/5"
                />
              </div>

              {/* Email Field */}
              <div className="space-y-4">
                <label className="text-[11px] text-gray-500 font-bold uppercase tracking-[0.3em]">Email</label>
                <input 
                  required
                  type="email"
                  placeholder="Enter your email"
                  className="w-full bg-transparent border-b border-white/10 py-4 outline-none focus:border-white transition-colors text-white font-light placeholder:text-white/5"
                />
              </div>

              {/* Message Field */}
              <div className="space-y-4">
                <label className="text-[11px] text-gray-500 font-bold uppercase tracking-[0.3em]">Message</label>
                <textarea 
                  required
                  rows={1}
                  placeholder="Tell us about your project"
                  className="w-full bg-transparent border-b border-white/10 py-4 outline-none focus:border-white transition-colors text-white font-light resize-none min-h-[50px] placeholder:text-white/5"
                ></textarea>
              </div>

              {/* Submit Button - Matched with site style */}
              <div className="pt-8 flex justify-center md:justify-start">
                <button 
                  disabled={formState === 'submitting'}
                  className="w-full md:w-auto md:px-10 bg-white text-black h-12 rounded-full text-[10px] font-bold uppercase tracking-[0.3em] hover:bg-gray-200 transition-all hover:scale-105 active:scale-95 disabled:opacity-50 shadow-2xl shadow-white/5"
                >
                  {formState === 'submitting' ? 'Sending...' : 'Send Message'}
                </button>
              </div>
            </form>
          )}
        </div>
      </main>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;1,400&display=swap');
        .font-serif {
          font-family: 'Playfair Display', serif;
        }
      `}</style>
    </div>
  );
};

export default Contact;
