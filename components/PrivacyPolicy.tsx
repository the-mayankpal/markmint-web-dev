
import React from 'react';
import { ArrowLeft } from 'lucide-react';

interface PrivacyPolicyProps {
  onBack: () => void;
}

const PrivacyPolicy: React.FC<PrivacyPolicyProps> = ({ onBack }) => {
  return (
    <div className="min-h-screen bg-black pt-40 pb-24 text-white">
      <div className="container mx-auto px-6 lg:px-12 max-w-4xl">
        <button 
          onClick={onBack}
          className="group flex items-center space-x-2 text-xs font-bold uppercase tracking-widest text-gray-500 hover:text-white transition-colors mb-12"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span>Back to Home</span>
        </button>

        <h1 className="text-5xl md:text-7xl font-light text-white mb-16 leading-tight">
          Privacy <br />
          <span className="italic">Policy.</span>
        </h1>

        <div className="space-y-12 text-gray-400 leading-relaxed text-lg">
          <section>
            <h2 className="text-2xl font-medium text-white mb-6">Introduction</h2>
            <p>
              At MarkMint, we are committed to protecting your personal information and your right to privacy. This Privacy Policy outlines how we collect, use, and safeguard your data when you interact with our digital agency services and website.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-medium text-white mb-6">Information We Collect</h2>
            <p className="mb-4">
              We collect information that you provide directly to us, such as when you request a consultation, subscribe to our newsletter, or use our AI Project Consultant. This may include:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Name and contact details (email address, phone number).</li>
              <li>Project details and business information.</li>
              <li>Interaction data with our AI-powered features.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-medium text-white mb-6">AI & Data Processing</h2>
            <p>
              Our website utilizes the Google Gemini API to provide interactive project estimations. While we do not store the specific content of these conversations for marketing purposes, data sent to the Gemini API is subject to Google's privacy protocols. We recommend not sharing sensitive or proprietary data within the AI chat interface.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-medium text-white mb-6">How We Use Your Data</h2>
            <p>
              Your information is primarily used to provide and improve our services, communicate with you regarding your inquiries, and send you occasional updates about our agency if you've opted in. We never sell your personal data to third parties.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-medium text-white mb-6">Cookie Policy</h2>
            <p>
              We use essential cookies to ensure our website functions correctly and to analyze how users interact with our content. You can manage your cookie preferences through your browser settings.
            </p>
          </section>

          <section className="pt-12 border-t border-white/10 text-sm text-gray-500">
            <p>Last Updated: January 30, 2026</p>
            <p>For any questions, contact us at: me.mayank.pal@gmail.com</p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
