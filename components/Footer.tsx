
import React from 'react';
import { ArrowUpRight } from 'lucide-react';

interface FooterProps {
  onNavigate?: (page: 'home' | 'privacy' | 'terms' | 'contact') => void;
}

const XIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932 6.064-6.932zm-1.294 19.497h2.039L6.486 3.24H4.298l13.31 17.41z" />
  </svg>
);

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { name: 'X', icon: <XIcon />, href: 'https://x.com/me_mayankpal' },
  ];

  const navigation = [
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Process', href: '#process' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'Contact Us', href: '#contact', type: 'page' as const },
  ];

  const expertise = [
    { name: 'Web Design', href: '#services' },
    { name: 'UX/UI Design', href: '#services' },
    { name: 'SEO Optimization', href: '#services' },
    { name: 'Graphic Design', href: '#services' },
  ];

  const handleNavClick = (e: React.MouseEvent, page: 'home' | 'privacy' | 'terms' | 'contact') => {
    e.preventDefault();
    onNavigate?.(page);
  };

  return (
    <footer className="bg-black text-white pt-24 pb-20 md:pt-32 md:pb-12 border-t border-white/5">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-24">
          
          <div className="lg:col-span-5">
            <div className="flex items-center space-x-3 mb-10 cursor-pointer" onClick={() => onNavigate?.('home')}>
              <div className="w-12 h-12 rounded-full border-2 border-white flex items-center justify-center font-bold text-2xl">M</div>
              <span className="text-3xl font-semibold tracking-tight">MarkMint</span>
            </div>
            
            <div className="max-w-md">
              <h4 className="text-xl md:text-2xl font-light mb-8 leading-tight">
                Stay updated with the latest digital trends and agency insights.
              </h4>
              <div className="flex flex-col space-y-4">
                <div className="relative group">
                  <input 
                    type="email" 
                    placeholder="Enter your email address" 
                    className="bg-transparent border-b border-gray-700 w-full py-4 text-white placeholder:text-gray-600 outline-none focus:border-white transition-colors"
                  />
                  <button className="absolute right-0 top-1/2 -translate-y-1/2 p-2 hover:translate-x-1 transition-transform">
                    <ArrowUpRight className="w-6 h-6" />
                  </button>
                </div>
                <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">
                  By subscribing, you agree to our privacy policy.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-12 lg:pl-12">
              <div>
                <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-gray-500 mb-8">Navigation</h4>
                <ul className="space-y-4">
                  {navigation.map((item) => (
                    <li key={item.name}>
                      <a 
                        href={item.href} 
                        onClick={(e) => {
                          if ('type' in item && item.type === 'page') {
                            handleNavClick(e, 'contact');
                          } else {
                            onNavigate?.('home');
                          }
                        }}
                        className="text-sm text-gray-400 hover:text-white transition-colors duration-300"
                      >
                        {item.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-gray-500 mb-8">Expertise</h4>
                <ul className="space-y-4">
                  {expertise.map((item) => (
                    <li key={item.name}>
                      <a 
                        href={item.href} 
                        onClick={() => onNavigate?.('home')}
                        className="text-sm text-gray-400 hover:text-white transition-colors duration-300"
                      >
                        {item.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="col-span-2 md:col-span-1">
                <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-gray-500 mb-8">Connect</h4>
                <div className="flex flex-wrap gap-4">
                  {socialLinks.map((social) => (
                    <a 
                      key={social.name} 
                      href={social.href} 
                      target={social.href !== '#' ? "_blank" : undefined}
                      rel={social.href !== '#' ? "noopener noreferrer" : undefined}
                      className="w-10 h-10 rounded-full border border-gray-800 flex items-center justify-center text-gray-400 hover:border-white hover:text-white hover:bg-white/5 transition-all duration-300"
                      aria-label={social.name}
                    >
                      {social.icon}
                    </a>
                  ))}
                </div>
                <div className="mt-10">
                  <p className="text-xs text-gray-500 uppercase tracking-widest font-bold mb-2">General Inquiry</p>
                  <a href="mailto:me.mayank.pal@gmail.com" className="text-sm font-medium hover:text-white transition-colors underline decoration-gray-800 underline-offset-8">
                    me.mayank.pal@gmail.com
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Improved Bottom Bar */}
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-[10px] text-gray-600 uppercase tracking-[0.15em] font-bold gap-y-10 md:gap-y-0">
          <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-2 text-center md:text-left">
            <span>© {currentYear} MarkMint Agency</span>
            <span className="hidden md:block text-gray-800">•</span>
            <span className="opacity-60 md:opacity-100">All Rights Reserved</span>
          </div>
          
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-4">
            <button onClick={(e) => handleNavClick(e, 'privacy')} className="hover:text-white transition-colors whitespace-nowrap">Privacy Policy</button>
            <button onClick={(e) => handleNavClick(e, 'terms')} className="hover:text-white transition-colors whitespace-nowrap">Terms of Service</button>
            <button className="hover:text-white transition-colors whitespace-nowrap">Cookie Settings</button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
