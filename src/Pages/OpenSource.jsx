import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Unlock, 
  GitBranch, 
  Database, 
  Server, 
  ShieldCheck, 
  Code2, 
  ArrowRight,
  Globe
} from 'lucide-react';

const OpenSource = () => {
  return (
    <div className="bg-white font-sans">
      
      {/* --- HERO SECTION (Terminal/Hacker Vibe) --- */}
      <div className="relative bg-gray-900 py-24 text-center text-white overflow-hidden">
        {/* Matrix-like Background */}
        <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[linear-gradient(0deg,transparent_24%,rgba(34,197,94,.3)_25%,rgba(34,197,94,.3)_26%,transparent_27%,transparent_74%,rgba(34,197,94,.3)_75%,rgba(34,197,94,.3)_76%,transparent_77%,transparent),linear-gradient(90deg,transparent_24%,rgba(34,197,94,.3)_25%,rgba(34,197,94,.3)_26%,transparent_27%,transparent_74%,rgba(34,197,94,.3)_75%,rgba(34,197,94,.3)_76%,transparent_77%,transparent)] bg-[size:50px_50px]"></div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-4">
          <div className="inline-flex items-center gap-2 border border-green-500/50 bg-green-500/10 px-3 py-1 rounded text-green-400 text-xs font-mono mb-6">
            <Unlock className="w-3 h-3" />
            <span>sudo execute innovation</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight">
            Enterprise Power. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-600">
              Zero Licensing Fees.
            </span>
          </h1>
          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            Why pay millions for proprietary software when you can own the code? We implement, customize, and maintain robust open-source technologies tailored for your business.
          </p>
        </div>
      </div>

      {/* --- THE PHILOSOPHY: FREEDOM --- */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center gap-16">
          
          {/* Visual: Git Branch Diagram */}
          <div className="w-full md:w-1/2 flex justify-center">
            <div className="relative w-80 h-80 bg-white border border-gray-100 rounded-2xl shadow-xl flex items-center justify-center p-8">
               {/* Center Node */}
               <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-blue-900 rounded-full flex items-center justify-center text-white z-20 shadow-lg">
                  <Code2 className="w-8 h-8" />
               </div>
               
               {/* Connected Nodes */}
               <div className="absolute top-10 left-10 w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center z-10 animate-bounce delay-100">
                  <ShieldCheck className="w-6 h-6" />
               </div>
               <div className="absolute bottom-10 right-10 w-12 h-12 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center z-10 animate-bounce delay-300">
                  <Database className="w-6 h-6" />
               </div>
               <div className="absolute bottom-10 left-10 w-12 h-12 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center z-10 animate-bounce delay-500">
                  <Globe className="w-6 h-6" />
               </div>

               {/* Connecting Lines (SVG) */}
               <svg className="absolute inset-0 w-full h-full z-0 pointer-events-none text-gray-200">
                  <line x1="50%" y1="50%" x2="20%" y2="20%" stroke="currentColor" strokeWidth="2" strokeDasharray="5,5" />
                  <line x1="50%" y1="50%" x2="80%" y2="80%" stroke="currentColor" strokeWidth="2" strokeDasharray="5,5" />
                  <line x1="50%" y1="50%" x2="20%" y2="80%" stroke="currentColor" strokeWidth="2" strokeDasharray="5,5" />
               </svg>
            </div>
          </div>

          {/* Text Content */}
          <div className="w-full md:w-1/2">
            <h2 className="text-3xl font-bold text-blue-900 mb-6">
              No Vendor Lock-in. Total Control.
            </h2>
            <p className="text-gray-600 text-lg mb-6 leading-relaxed">
              Proprietary software traps you. Open source sets you free. As a startup, you need the flexibility to modify your tools as you pivot and grow.
            </p>
            <p className="text-gray-600 mb-8 leading-relaxed">
              Quentova specializes in adopting community-driven software (like Odoo, Magento, or Moodle) and customizing it to fit your exact workflow. You get the stability of tested software with the flexibility of custom code.
            </p>
            
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <GitBranch className="w-6 h-6 text-green-500 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-gray-900">Custom Forks</h4>
                  <p className="text-sm text-gray-500">We modify the core code to do exactly what you need.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <ShieldCheck className="w-6 h-6 text-green-500 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-gray-900">Security Audits</h4>
                  <p className="text-sm text-gray-500">We patch vulnerabilities and keep your instance secure.</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* --- SERVICES GRID --- */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-blue-900">Open Source Implementation</h2>
            <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
              We work with the world's most popular open-source platforms.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            
            {/* Service 1 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg transition-all group">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-6 text-orange-600">
                <Database className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">CRM & ERP (Odoo/SuiteCRM)</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                Manage your leads and operations without paying expensive per-user fees to Salesforce. We customize Odoo and SuiteCRM for startups.
              </p>
            </div>

            {/* Service 2 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg transition-all group">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-6 text-blue-600">
                <Globe className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">E-Commerce (Magento/OpenCart)</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                Building robust online stores using Magento or OpenCart. Perfect for businesses that need deep inventory management features.
              </p>
            </div>

            {/* Service 3 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg transition-all group">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-6 text-green-600">
                <Server className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">LMS (Moodle)</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                For EdTech startups and corporate training. We customize Moodle to create engaging learning experiences with custom dashboards.
              </p>
            </div>

            {/* Service 4 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg transition-all group">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-6 text-purple-600">
                <Code2 className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">API Development</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                Connecting open-source tools with other software using REST/GraphQL APIs. We make your systems talk to each other.
              </p>
            </div>

            {/* Service 5 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg transition-all group">
              <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center mb-6 text-yellow-600">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Migration Services</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                Trapped in expensive proprietary software? We migrate your data securely to an open-source alternative with zero downtime.
              </p>
            </div>

            {/* Service 6 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg transition-all group">
              <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center mb-6 text-gray-600">
                <Unlock className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Maintenance & Support</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                Open source needs care. We handle updates, security patches, and server management so you can focus on business.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* --- CTA BOTTOM --- */}
      <section className="py-20 bg-gray-900 text-white text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-6">
            Ready to own your technology?
          </h2>
          <p className="text-gray-400 text-lg mb-8 max-w-2xl mx-auto">
            Stop renting your infrastructure. Start building assets that belong to you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/contact" 
              className="px-8 py-4 bg-green-600 hover:bg-green-500 text-white font-bold rounded-lg shadow-lg transition-all hover:-translate-y-1 flex items-center justify-center gap-2"
            >
              Discuss Your Requirements <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};

export default OpenSource;