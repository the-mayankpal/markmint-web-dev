
import React, { useState, useEffect } from 'react';
import { Zap, Globe, LayoutDashboard, UserPlus, Cpu, Activity, ArrowUpRight } from 'lucide-react';
import { Service } from '../types';

interface ExpertiseProps {
  onServiceClick: (service: Service) => void;
}

const Expertise: React.FC<ExpertiseProps> = ({ onServiceClick }) => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const services = [
    {
      id: 'landing-pages',
      title: "Landing Page Development",
      description: "High-converting single pages for products, ads, launches, and validation.",
      detailedDescription: "In the digital economy, first impressions are everything. We build landing pages designed with one goal in mind: conversion. Using psychological triggers and high-performance engineering, we turn traffic into results.",
      style: {
        background: "linear-gradient(135deg, #EAF2FF 0%, #DCE8FF 100%)",
        isDark: false,
      },
      icon: <Zap className="w-8 h-8" />,
      deliverables: ["Conversion Rate Optimization", "Mobile-First Architecture", "Integrated Analytics Tracking", "A/B Testing Infrastructure"]
    },
    {
      id: 'business-websites',
      title: "Business Website Development",
      description: "4–6 page modern websites for brands, startups, and service businesses.",
      detailedDescription: "A modern business needs a digital home that speaks with authority. We craft cohesive multi-page experiences that establish trust, showcase your brand's unique value, and facilitate professional growth.",
      style: {
        background: "#DFF6EC",
        isDark: false,
      },
      icon: <Globe className="w-8 h-8" />,
      deliverables: ["Custom Brand Integration", "Strategic Site Architecture", "SEO-Optimized Content Structure", "Responsive Across All Devices"]
    },
    {
      id: 'web-apps',
      title: "Web App & Dashboard Interfaces",
      description: "Frontend dashboards, admin panels, and SaaS UI builds.",
      detailedDescription: "Complexity requires clarity. We specialize in building intuitive, high-reactivity user interfaces for SaaS products and internal tools, ensuring that your data isn't just visible, but actionable.",
      style: {
        background: "#0F172A",
        isDark: true,
        headingColor: "text-white",
        subtextColor: "text-[#CBD5E1]"
      },
      icon: <LayoutDashboard className="w-8 h-8" />,
      deliverables: ["Modular Component Systems", "Real-time Data Visualization", "User Permissions Logic", "Performance-Driven Frontend"]
    },
    {
      id: 'waitlist-systems',
      title: "Waitlist & Lead Capture Systems",
      description: "Email collection systems, early access pages, and custom signup flows.",
      detailedDescription: "Building hype is an art. We create high-speed waitlist systems that validate your market early, capture high-intent leads, and integrate directly with your marketing stack.",
      style: {
        background: "linear-gradient(135deg, #FFEDE4 0%, #FFD8C8 100%)",
        topBorder: "#F2B6A0",
        isDark: false,
      },
      icon: <UserPlus className="w-8 h-8" />,
      deliverables: ["Custom Form Validation", "Viral Referral Mechanisms", "Email Provider Integration", "Instant Lead Notifications"]
    },
    {
      id: 'custom-integrations',
      title: "Custom Features & Integrations",
      description: "Authentication, payments, CMS setup, APIs, and third-party integrations.",
      detailedDescription: "We connect the dots between your business and the tools you use. Whether it's payment processing, custom CMS architecture, or proprietary API development, we handle the technical heavy lifting.",
      style: {
        background: "#F3EDE2",
        innerShadow: "inset 0 4px 20px rgba(0,0,0,0.03)",
        isDark: false,
      },
      icon: <Cpu className="w-8 h-8" />,
      deliverables: ["Payment Gateway Setup", "Advanced Auth Systems", "Headless CMS Configuration", "Custom API Development"]
    },
    {
      id: 'optimization',
      title: "Optimization & Maintenance",
      description: "Speed optimization, deployment, updates, bug fixes, and ongoing improvements.",
      detailedDescription: "The web moves fast. We ensure your site moves faster. Our maintenance and optimization services keep your digital presence healthy, secure, and at the top of performance benchmarks.",
      style: {
        background: "#DDF3F2",
        indexColor: "#1F6F6B",
        isDark: false,
      },
      icon: <Activity className="w-8 h-8" />,
      deliverables: ["Core Web Vitals Optimization", "Monthly Security Audits", "Managed Cloud Deployment", "Priority Technical Support"]
    }
  ];

  return (
    <div className="py-32 bg-black relative">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="flex flex-col mb-24">
          <span className="text-[10px] font-bold tracking-[0.5em] uppercase text-gray-500 mb-6 block">Our Services</span>
          <h2 className="text-4xl md:text-7xl font-light text-white leading-[1.1] tracking-tight">
            Digital Solutions <br />
            <span className="italic text-white/40">Engineered for Excellence.</span>
          </h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 relative">
          {services.map((service, idx) => (
            <div 
              key={idx} 
              onClick={() => onServiceClick({
                id: service.id,
                title: service.title,
                description: service.description,
                detailedDescription: service.detailedDescription,
                bgGradient: typeof service.style.background === 'string' ? service.style.background : '',
                icon: service.icon,
                deliverables: service.deliverables
              })}
              className={`group relative p-8 md:p-10 rounded-[40px] flex flex-col min-h-[380px] md:min-h-[420px] transition-all duration-700 cursor-pointer shadow-2xl border border-white/5 hover:-translate-y-2 lg:hover:-translate-y-4 lg:hover:rotate-1 overflow-hidden`}
              style={{
                background: service.style.background,
                boxShadow: service.style.innerShadow || 'none',
                borderTop: service.style.topBorder ? `2px solid ${service.style.topBorder}` : 'none',
                ...(isMobile ? { 
                  position: 'sticky',
                  top: '100px',
                  zIndex: 10 + idx,
                  marginBottom: idx === services.length - 1 ? '0' : '80px'
                } : {})
              }}
            >
              {/* Index Number */}
              <span 
                className={`text-5xl md:text-6xl font-light leading-none select-none tracking-tighter`}
                style={{ 
                  color: service.style.indexColor || (service.style.isDark ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.9)')
                }}
              >
                {idx + 1}
              </span>

              {/* Main Content Area */}
              <div className="flex-1 flex flex-col justify-center py-6">
                <div className="space-y-3">
                   <div className={`${service.style.isDark ? 'text-[#CBD5E1]' : 'text-black/50'} font-medium text-base leading-tight`}>
                      Service
                   </div>
                   <h4 className={`text-3xl md:text-4xl font-bold tracking-tighter leading-[0.9] group-hover:translate-x-1 transition-transform duration-500 ${service.style.isDark ? (service.style.headingColor || 'text-white') : 'text-black'}`}>
                      {service.title}
                   </h4>
                   <p className={`text-sm md:text-base font-medium max-w-[260px] pt-2 leading-relaxed opacity-80 group-hover:opacity-100 transition-opacity duration-500 ${service.style.isDark ? (service.style.subtextColor || 'text-[#CBD5E1]') : 'text-black/70'}`}>
                      {service.description}
                   </p>
                </div>
              </div>

              {/* Footer Action */}
              <div className={`mt-4 flex items-center justify-between border-t pt-6 ${service.style.isDark ? 'border-white/10' : 'border-black/10'}`}>
                <div className="flex items-center space-x-3">
                  <div className={`w-8 h-8 rounded-full border flex items-center justify-center ${service.style.isDark ? 'border-white/20 text-white' : 'border-black/20 text-black'}`}>
                    {React.cloneElement(service.icon as React.ReactElement, { className: "w-4 h-4" })}
                  </div>
                  <span className={`text-[9px] font-bold uppercase tracking-[0.2em] ${service.style.isDark ? 'text-white/60' : 'text-black/60'}`}>
                    Service Details
                  </span>
                </div>
                
                <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-500 group-hover:scale-110 shadow-lg ${service.style.isDark ? 'bg-white text-black' : 'bg-black text-white'}`}>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-500 group-hover:rotate-45" />
                </div>
              </div>

              {/* Subtle Noise Texture */}
              <div className="absolute inset-0 opacity-[0.04] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')] brightness-0" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Expertise;
