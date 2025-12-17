import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Building2, 
  TrendingUp, 
  Users, 
  Globe, 
  BarChart3, 
  CheckCircle, 
  ShoppingCart, 
  Download,
  ChevronDown,
  ChevronUp,
  Briefcase,
  PieChart
} from 'lucide-react';

const CorporalPremium = () => {
  // FAQ Toggle State
  const [openFaq, setOpenFaq] = useState(null);

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const faqs = [
    {
      question: "Is this theme suitable for large enterprises?",
      answer: "Yes, Corporal Premium is built to handle content-heavy websites with thousands of pages without compromising speed."
    },
    {
      question: "Can I integrate my CRM?",
      answer: "Absolutely. The theme supports integrations with HubSpot, Salesforce, and Zoho via standard forms or API connectors."
    },
    {
      question: "Does it support charts and graphs?",
      answer: "Yes, it comes with built-in styling for Chart.js and Google Charts, making your annual reports and data visualization look professional."
    }
  ];

  return (
    <div className="bg-white font-sans">
      
      {/* --- HERO SECTION --- */}
      <section className="relative pt-24 pb-20 lg:pt-32 lg:pb-28 overflow-hidden bg-slate-50">
        {/* Background Grid */}
        <div className="absolute top-0 left-0 w-full h-full bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 border border-blue-200 text-blue-700 text-xs font-bold uppercase tracking-widest mb-6">
            <Building2 className="w-3 h-3" />
            For Modern Businesses
          </div>

          <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 mb-6 leading-tight">
            Corporal Premium <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-indigo-600">
              Serious Business, Serious Growth
            </span>
          </h1>
          
          <p className="text-slate-500 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            The definitive theme for Consulting Firms, Financial Advisors, and B2B Agencies. Clean, authoritative, and built to convert visitors into leads.
          </p>
          
          {/* --- ACTION BUTTON --- */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Link 
              to="/contact" 
              className="px-8 py-4 bg-blue-800 hover:bg-blue-900 text-white font-bold rounded-lg shadow-lg hover:shadow-blue-900/20 hover:-translate-y-1 transition-all flex items-center justify-center gap-2"
            >
              <ShoppingCart className="w-5 h-5" />
              Buy License for $59
            </Link>
          </div>

          {/* --- BROWSER MOCKUP (Clean Business Style) --- */}
          <div className="relative max-w-5xl mx-auto">
            <div className="rounded-t-xl border border-slate-200 bg-white shadow-2xl overflow-hidden">
              {/* Browser Header */}
              <div className="h-10 bg-slate-100 border-b border-slate-200 flex items-center px-4 space-x-2">
                <div className="flex space-x-1.5">
                  <div className="w-3 h-3 rounded-full bg-slate-300"></div>
                  <div className="w-3 h-3 rounded-full bg-slate-300"></div>
                  <div className="w-3 h-3 rounded-full bg-slate-300"></div>
                </div>
                <div className="flex-1 text-center">
                  <div className="bg-white w-1/3 mx-auto h-6 rounded-sm text-[10px] text-slate-400 flex items-center justify-center font-mono border border-slate-200">
                    corporal.quentova.com
                  </div>
                </div>
              </div>
              
              {/* Theme Preview Content */}
              <div className="aspect-[16/9] bg-white relative overflow-hidden group cursor-pointer">
                <div className="w-full h-full flex flex-col">
                    {/* Header */}
                    <div className="h-16 border-b border-slate-100 flex items-center justify-between px-8">
                        <div className="w-24 h-6 bg-blue-900 rounded"></div>
                        <div className="flex gap-4">
                            <div className="w-16 h-2 bg-slate-300 rounded"></div>
                            <div className="w-16 h-2 bg-slate-300 rounded"></div>
                            <div className="w-16 h-2 bg-slate-300 rounded"></div>
                            <div className="w-24 h-8 bg-blue-600 rounded text-white text-[8px] flex items-center justify-center">CONSULTING</div>
                        </div>
                    </div>
                    {/* Hero */}
                    <div className="flex-1 bg-slate-50 flex items-center px-12 gap-8">
                        <div className="w-1/2 space-y-4">
                            <div className="w-full h-8 bg-slate-800 rounded"></div>
                            <div className="w-3/4 h-8 bg-slate-800 rounded"></div>
                            <div className="w-full h-3 bg-slate-400 rounded mt-2"></div>
                            <div className="w-1/2 h-3 bg-slate-400 rounded"></div>
                            <div className="w-32 h-10 bg-blue-600 rounded mt-4"></div>
                        </div>
                        <div className="w-1/2 h-48 bg-white border border-slate-200 rounded-lg shadow-sm flex items-center justify-center">
                            <BarChart3 className="w-16 h-16 text-blue-100" />
                        </div>
                    </div>
                    {/* Logos */}
                    <div className="h-16 border-t border-slate-100 flex items-center justify-around px-12">
                         <div className="w-16 h-4 bg-slate-200 rounded"></div>
                         <div className="w-16 h-4 bg-slate-200 rounded"></div>
                         <div className="w-16 h-4 bg-slate-200 rounded"></div>
                         <div className="w-16 h-4 bg-slate-200 rounded"></div>
                    </div>
                </div>
              </div>
            </div>
            
            <div className="absolute -inset-4 bg-blue-200 rounded-[2rem] opacity-20 blur-2xl -z-10"></div>
          </div>
        </div>
      </section>

      {/* --- FEATURES GRID (Corporate Focus) --- */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-900">Why Top Firms Choose Corporal</h2>
          <p className="text-slate-500 mt-4">Designed for clarity, trust, and conversion.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Feature 1: Services Layout */}
          <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200 hover:border-blue-300 transition-colors">
             <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center mb-4">
                <Briefcase className="w-6 h-6" />
             </div>
             <h3 className="text-xl font-bold text-slate-900 mb-2">Professional Services</h3>
             <p className="text-slate-500 text-sm">
                Dedicated layouts to showcase your expertise, whether it's tax audit, legal consulting, or IT strategy.
             </p>
          </div>

          {/* Feature 2: Data Viz */}
          <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200 hover:border-blue-300 transition-colors">
             <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-lg flex items-center justify-center mb-4">
                <PieChart className="w-6 h-6" />
             </div>
             <h3 className="text-xl font-bold text-slate-900 mb-2">Data Visualization</h3>
             <p className="text-slate-500 text-sm">
                Impress clients with animated counters, progress bars, and charts to present your annual growth.
             </p>
          </div>

          {/* Feature 3: Team */}
          <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200 hover:border-blue-300 transition-colors">
             <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-lg flex items-center justify-center mb-4">
                <Users className="w-6 h-6" />
             </div>
             <h3 className="text-xl font-bold text-slate-900 mb-2">Leadership Profiles</h3>
             <p className="text-slate-500 text-sm">
                Clean and respectful team sections to highlight your board of directors and key partners.
             </p>
          </div>

          {/* Large Feature: Case Studies */}
          <div className="md:col-span-2 bg-slate-900 text-white p-8 rounded-xl flex flex-col md:flex-row items-center gap-8">
             <div className="flex-1">
                <div className="w-12 h-12 bg-blue-500 text-white rounded-lg flex items-center justify-center mb-4">
                   <TrendingUp className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-2">Case Study Templates</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                   In B2B, proof is everything. Use our detailed Case Study post type to explain the Problem, Solution, and Result of your past projects.
                </p>
             </div>
             <div className="w-full md:w-48 bg-slate-800 rounded-lg p-4 border border-slate-700">
                <div className="h-2 bg-slate-600 rounded w-1/3 mb-4"></div>
                <div className="h-2 bg-slate-700 rounded w-full mb-2"></div>
                <div className="h-2 bg-slate-700 rounded w-full mb-2"></div>
                <div className="h-2 bg-slate-700 rounded w-2/3 mb-4"></div>
                <div className="h-8 bg-blue-600 rounded w-full flex items-center justify-center text-[10px] font-bold">READ CASE STUDY</div>
             </div>
          </div>

          {/* Feature 4: Global */}
          <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200 hover:border-blue-300 transition-colors">
             <div className="w-12 h-12 bg-orange-50 text-orange-600 rounded-lg flex items-center justify-center mb-4">
                <Globe className="w-6 h-6" />
             </div>
             <h3 className="text-xl font-bold text-slate-900 mb-2">Global Presence</h3>
             <p className="text-slate-500 text-sm">
                Built-in map integrations and multi-location office contact forms for international firms.
             </p>
          </div>

        </div>
      </section>

      {/* --- PRICING & INCLUSIONS --- */}
      <section className="py-20 bg-slate-50 border-t border-slate-200">
        <div className="max-w-5xl mx-auto px-4 flex flex-col md:flex-row gap-12 items-center">
           
           <div className="flex-1 space-y-6">
              <h2 className="text-3xl font-bold text-slate-900">Corporate License</h2>
              <p className="text-slate-600 text-lg">
                 One license covers your entire corporate identity. Secure, fast, and ready for business.
              </p>
              
              <div className="grid grid-cols-2 gap-4">
                 {[
                    "Unlimited Pages", "Premium Plugins", 
                    "Stock Photos Included", "One-Click Import", 
                    "Priority Email Support", "White Label Ready"
                 ].map((item, i) => (
                    <div key={i} className="flex items-center gap-2">
                       <CheckCircle className="w-5 h-5 text-blue-600" />
                       <span className="text-slate-700 font-medium">{item}</span>
                    </div>
                 ))}
              </div>
           </div>

           {/* Pricing Card */}
           <div className="w-full md:w-80 bg-white p-8 rounded-2xl shadow-xl border border-slate-100 relative">
              <div className="text-center">
                 <p className="text-blue-600 uppercase text-xs font-bold tracking-widest mb-2">Full Access</p>
                 <span className="text-5xl font-extrabold text-slate-900">$59</span>
                 <p className="text-slate-400 text-sm mt-2">One-time payment</p>
              </div>
              
              <div className="my-8 border-t border-slate-100"></div>

              <Link 
                to="/contact" 
                className="w-full py-4 bg-blue-800 hover:bg-blue-900 text-white font-bold rounded-lg transition-all shadow-lg flex items-center justify-center gap-2"
              >
                 <Download className="w-5 h-5" />
                 Buy Corporal
              </Link>
           </div>

        </div>
      </section>

      {/* --- FAQ SECTION --- */}
      <section className="py-20 max-w-3xl mx-auto px-4">
         <h2 className="text-2xl font-bold text-center mb-10 text-slate-900">Frequently Asked Questions</h2>
         <div className="space-y-4">
            {faqs.map((faq, index) => (
               <div key={index} className="border border-slate-200 rounded-lg bg-white overflow-hidden">
                  <button 
                     onClick={() => toggleFaq(index)}
                     className="w-full px-6 py-4 flex items-center justify-between text-left font-semibold text-slate-900 hover:bg-slate-50 transition-colors"
                  >
                     {faq.question}
                     {openFaq === index ? <ChevronUp className="w-5 h-5 text-slate-500" /> : <ChevronDown className="w-5 h-5 text-slate-500" />}
                  </button>
                  {openFaq === index && (
                     <div className="px-6 pb-4 pt-0 text-slate-600 text-sm leading-relaxed border-t border-slate-100 mt-2">
                        {faq.answer}
                     </div>
                  )}
               </div>
            ))}
         </div>
      </section>

      {/* --- CTA BOTTOM --- */}
      <section className="py-12 bg-white border-t border-slate-200 text-center">
         <p className="text-slate-600 mb-4">Need a custom quote for bulk licenses?</p>
         <Link to="/contact" className="inline-flex items-center text-blue-700 font-bold hover:underline">
            <Briefcase className="w-4 h-4 mr-2" />
            Contact Corporate Sales
         </Link>
      </section>

    </div>
  );
};

export default CorporalPremium;