import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  ShieldCheck, 
  Lock, 
  Building2, 
  Briefcase, 
  Server, 
  CheckCircle2, 
  ShoppingCart, 
  Download,
  ChevronDown,
  ChevronUp,
  Globe
} from 'lucide-react';

const GuardianPremium = () => {
  // FAQ Toggle State
  const [openFaq, setOpenFaq] = useState(null);

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const faqs = [
    {
      question: "Is this theme GDPR compliant?",
      answer: "Absolutely. Guardian Premium includes built-in cookie consent banners and privacy policy page templates tailored for compliance."
    },
    {
      question: "Can I integrate payment gateways?",
      answer: "Yes, it fully supports WooCommerce, Stripe, and PayPal integrations with secure checkout layouts pre-designed."
    },
    {
      question: "Is it suitable for non-technical users?",
      answer: "Yes. It comes with a Visual Page Builder. You can edit text and images just by clicking on them."
    }
  ];

  return (
    <div className="bg-slate-50 font-sans">
      
      {/* --- HERO SECTION --- */}
      <section className="relative pt-24 pb-20 lg:pt-32 lg:pb-28 overflow-hidden bg-slate-900 text-white">
        {/* Background Patterns */}
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-amber-500/10 rounded-full blur-[100px] translate-x-1/2 -translate-y-1/2"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-amber-400 text-xs font-bold uppercase tracking-widest mb-6">
            <ShieldCheck className="w-3 h-3" />
            Enterprise Grade Security
          </div>

          <h1 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight">
            Guardian Premium <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-200 to-slate-400">
              The Foundation of Trust
            </span>
          </h1>
          
          <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            A robust, secure, and professional theme designed for Fintech, Legal, and Corporate startups. Exude authority from the first click.
          </p>
          
          {/* --- ACTION BUTTONS (Only Buy Now) --- */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Link 
              to="/contact" 
              className="px-8 py-4 bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold rounded-xl shadow-lg hover:shadow-amber-500/20 hover:-translate-y-1 transition-all flex items-center justify-center gap-2"
            >
              <ShoppingCart className="w-5 h-5" />
              Buy Now for $59
            </Link>
          </div>

          {/* --- BROWSER MOCKUP (Static, No Overlay Link) --- */}
          <div className="relative max-w-5xl mx-auto">
            <div className="rounded-t-2xl border border-slate-700 bg-slate-800 shadow-2xl overflow-hidden">
              {/* Browser Header */}
              <div className="h-10 bg-slate-900 border-b border-slate-700 flex items-center px-4 space-x-2">
                <div className="flex space-x-1.5">
                  <div className="w-3 h-3 rounded-full bg-slate-600"></div>
                  <div className="w-3 h-3 rounded-full bg-slate-600"></div>
                  <div className="w-3 h-3 rounded-full bg-slate-600"></div>
                </div>
                <div className="flex-1 text-center">
                  <div className="bg-slate-800 w-1/3 mx-auto h-5 rounded text-[10px] text-slate-500 flex items-center justify-center font-mono">
                    <Lock className="w-2 h-2 mr-1" /> guardian.quentova.com
                  </div>
                </div>
              </div>
              
              {/* Theme Preview Content */}
              <div className="aspect-[16/9] bg-white relative overflow-hidden">
                {/* Hero Area inside Mockup */}
                <div className="w-full h-full flex">
                    {/* Sidebar */}
                    <div className="w-1/5 h-full bg-slate-50 border-r border-slate-100 p-4 hidden md:block">
                        <div className="w-8 h-8 bg-slate-900 rounded mb-6"></div>
                        <div className="space-y-3">
                            <div className="w-full h-2 bg-slate-200 rounded"></div>
                            <div className="w-3/4 h-2 bg-slate-200 rounded"></div>
                            <div className="w-5/6 h-2 bg-slate-200 rounded"></div>
                        </div>
                    </div>
                    {/* Main Content */}
                    <div className="flex-1 p-8">
                        <div className="flex justify-between items-center mb-8">
                            <div className="space-y-2">
                                <div className="w-48 h-6 bg-slate-800 rounded"></div>
                                <div className="w-32 h-3 bg-amber-500 rounded"></div>
                            </div>
                            <div className="w-24 h-8 bg-slate-200 rounded"></div>
                        </div>
                        <div className="grid grid-cols-3 gap-4">
                            <div className="h-32 bg-slate-50 border border-slate-100 rounded-lg p-4">
                                <div className="w-8 h-8 bg-blue-100 rounded mb-2"></div>
                                <div className="w-full h-2 bg-slate-200 rounded mb-1"></div>
                                <div className="w-2/3 h-2 bg-slate-200 rounded"></div>
                            </div>
                            <div className="h-32 bg-slate-50 border border-slate-100 rounded-lg p-4">
                                <div className="w-8 h-8 bg-green-100 rounded mb-2"></div>
                                <div className="w-full h-2 bg-slate-200 rounded mb-1"></div>
                                <div className="w-2/3 h-2 bg-slate-200 rounded"></div>
                            </div>
                            <div className="h-32 bg-slate-50 border border-slate-100 rounded-lg p-4">
                                <div className="w-8 h-8 bg-purple-100 rounded mb-2"></div>
                                <div className="w-full h-2 bg-slate-200 rounded mb-1"></div>
                                <div className="w-2/3 h-2 bg-slate-200 rounded"></div>
                            </div>
                        </div>
                    </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- FEATURES GRID --- */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-900">Engineered for Stability</h2>
          <p className="text-slate-500 mt-4">For businesses that cannot afford downtime.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          
          {/* Tall Card */}
          <div className="md:col-span-1 md:row-span-2 bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex flex-col items-center text-center">
             <div className="w-14 h-14 bg-amber-100 rounded-full flex items-center justify-center mb-6 text-amber-600">
                <ShieldCheck className="w-7 h-7" />
             </div>
             <h3 className="text-lg font-bold text-slate-900 mb-2">Bank-Grade Security</h3>
             <p className="text-slate-500 text-sm leading-relaxed mb-4">
                Code audited for vulnerabilities. Includes SQL injection protection, XSS barriers, and secure headers by default.
             </p>
             <div className="mt-auto w-full h-32 bg-slate-50 rounded-lg border border-slate-100 relative overflow-hidden">
                <div className="absolute top-4 left-4 right-4 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <div className="absolute top-8 left-4 w-1/2 h-2 bg-slate-200 rounded-full"></div>
             </div>
          </div>

          {/* Wide Card */}
          <div className="md:col-span-2 bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
             <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-blue-800">
                   <Building2 className="w-6 h-6" />
                </div>
                <span className="bg-slate-100 text-slate-600 px-2 py-1 rounded text-xs font-bold">New</span>
             </div>
             <h3 className="text-xl font-bold text-slate-900 mb-2">Corporate Layouts</h3>
             <p className="text-slate-500 text-sm">
                Includes 12+ pre-made layouts specifically for Law Firms, SaaS Dashboards, Finance Agencies, and Consulting groups.
             </p>
          </div>

          {/* Standard Card */}
          <div className="md:col-span-1 bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
             <Lock className="w-10 h-10 text-slate-700 mb-4" />
             <h3 className="text-lg font-bold text-slate-900 mb-2">Member Area</h3>
             <p className="text-slate-500 text-sm">
                Built-in login/signup templates with protected content capability.
             </p>
          </div>

          {/* Standard Card 2 */}
          <div className="md:col-span-1 bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
             <Globe className="w-10 h-10 text-slate-700 mb-4" />
             <h3 className="text-lg font-bold text-slate-900 mb-2">Multi-Lingual</h3>
             <p className="text-slate-500 text-sm">
                WPML ready and RTL support (Arabic/Hebrew) included out of the box.
             </p>
          </div>

          {/* Wide Card 2 */}
          <div className="md:col-span-2 bg-slate-800 p-8 rounded-2xl shadow-sm border border-slate-700 text-white relative overflow-hidden">
             <div className="relative z-10">
                <Server className="w-10 h-10 text-amber-400 mb-4" />
                <h3 className="text-xl font-bold mb-2">Enterprise Performance</h3>
                <p className="text-slate-300 text-sm">
                   Optimized for high-traffic handling. Caching compatible and database optimized.
                </p>
             </div>
             <div className="absolute right-0 top-0 w-32 h-full bg-gradient-to-l from-slate-900 to-transparent"></div>
          </div>

        </div>
      </section>

      {/* --- PRICING & VALUE --- */}
      <section className="py-20 bg-white border-t border-slate-200">
        <div className="max-w-5xl mx-auto px-4 flex flex-col md:flex-row gap-12 items-center">
           
           <div className="flex-1 space-y-6">
              <h2 className="text-3xl font-bold text-slate-900">Invest in Reliability</h2>
              <p className="text-slate-600 text-lg">
                 Guardian Premium isn't just a theme; it's a long-term asset for your company. No subscription fees, just a solid product.
              </p>
              
              <div className="grid grid-cols-2 gap-4">
                 {[
                    "Lifetime Usage", "6 Months Support", 
                    "PSD/Figma Files", "SEO Audit Report", 
                    "Child Theme", "Video Tutorials"
                 ].map((item, i) => (
                    <div key={i} className="flex items-center gap-2">
                       <CheckCircle2 className="w-5 h-5 text-green-500" />
                       <span className="text-slate-700 font-medium">{item}</span>
                    </div>
                 ))}
              </div>
           </div>

           {/* Pricing Card */}
           <div className="w-full md:w-80 bg-slate-900 text-white p-8 rounded-3xl shadow-2xl relative">
              <div className="text-center">
                 <p className="text-slate-400 uppercase text-xs font-bold tracking-widest mb-2">Standard License</p>
                 <span className="text-5xl font-extrabold text-white">$59</span>
                 <p className="text-slate-400 text-sm mt-2">One-time payment</p>
              </div>
              
              <div className="my-8 border-t border-slate-700"></div>

              <Link 
                to="/contact" 
                className="w-full py-4 bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold rounded-xl transition-all shadow-lg flex items-center justify-center gap-2"
              >
                 <Download className="w-5 h-5" />
                 Get Guardian
              </Link>
           </div>

        </div>
      </section>

      {/* --- FAQ SECTION --- */}
      <section className="py-20 max-w-3xl mx-auto px-4">
         <h2 className="text-2xl font-bold text-center mb-10 text-slate-900">Common Questions</h2>
         <div className="space-y-4">
            {faqs.map((faq, index) => (
               <div key={index} className="border border-slate-200 rounded-xl bg-white overflow-hidden">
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
      <section className="py-12 bg-slate-100 border-t border-slate-200 text-center">
         <p className="text-slate-600 mb-4">Need a custom enterprise license?</p>
         <Link to="/contact" className="inline-flex items-center text-slate-900 font-bold hover:underline">
            <Briefcase className="w-4 h-4 mr-2" />
            Contact Sales Team
         </Link>
      </section>

    </div>
  );
};

export default GuardianPremium;