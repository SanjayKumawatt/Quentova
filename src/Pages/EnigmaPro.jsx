import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Monitor, 
  Smartphone, 
  Zap, 
  Check, 
  ShoppingCart, 
  Eye, 
  Download,
  LayoutTemplate,
  Palette,
  Globe,
  HelpCircle,
  ChevronDown,
  ChevronUp,
  Star
} from 'lucide-react';

const EnigmaPro = () => {
  // FAQ Toggle State
  const [openFaq, setOpenFaq] = useState(null);

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const faqs = [
    {
      question: "Can I use this for multiple projects?",
      answer: "Yes! The standard license allows you to use Enigma Pro on unlimited personal and commercial projects. No recurring fees."
    },
    {
      question: "Do I need coding knowledge?",
      answer: "Not at all. Enigma Pro comes with a Drag & Drop builder. However, developers can easily extend it using the clean React/Code structure."
    },
    {
      question: "Is support included?",
      answer: "Yes, you get 6 months of premium support directly from our dev team and lifetime free updates."
    }
  ];

  return (
    <div className="bg-gray-50 font-sans">
      
      {/* --- HERO SECTION --- */}
      <section className="relative pt-24 pb-20 lg:pt-32 lg:pb-28 overflow-hidden bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-xs font-bold uppercase tracking-widest mb-6">
            <Star className="w-3 h-3 fill-blue-600" />
            #1 Rated Startup Theme
          </div>

          <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 mb-6 leading-tight">
            Launch Your Startup MVP <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">
              In Hours, Not Months
            </span>
          </h1>
          
          <p className="text-gray-500 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            Enigma Pro is the ultimate multi-purpose theme for SaaS, Agencies, and Startups. Clean code, blazing fast speed, and conversion-focused design.
          </p>
          
          {/* --- ACTION BUTTONS (Links Added) --- */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            {/* Buy Button -> Goes to Contact Page */}
            <Link 
              to="/contact" 
              className="px-8 py-4 bg-blue-900 hover:bg-blue-800 text-white font-bold rounded-xl shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all flex items-center justify-center gap-2"
            >
              <ShoppingCart className="w-5 h-5" />
              Buy Now for $49
            </Link>
            
            
          </div>

          {/* --- BROWSER MOCKUP --- */}
          <div className="relative max-w-5xl mx-auto">
            <div className="rounded-2xl border border-gray-200 bg-white shadow-2xl overflow-hidden">
              <div className="h-10 bg-gray-50 border-b border-gray-200 flex items-center px-4 space-x-2">
                <div className="flex space-x-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-400"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                  <div className="w-3 h-3 rounded-full bg-green-400"></div>
                </div>
                <div className="flex-1 text-center">
                  <div className="bg-white w-1/2 mx-auto h-6 rounded-md text-[10px] text-gray-400 flex items-center justify-center font-mono">
                    enigma-pro.quentova.com
                  </div>
                </div>
              </div>
              
              <div className="aspect-[16/9] bg-white relative overflow-hidden group cursor-pointer">
                <div className="absolute top-0 w-full h-2/3 bg-gradient-to-br from-gray-50 to-blue-50 flex flex-col items-center justify-center p-8">
                   <div className="w-32 h-8 bg-blue-100 rounded-full mb-4"></div>
                   <div className="w-2/3 h-10 bg-gray-200 rounded-lg mb-2"></div>
                   <div className="w-1/2 h-4 bg-gray-100 rounded-lg mb-8"></div>
                   <div className="flex gap-2">
                      <div className="w-24 h-8 bg-blue-600 rounded-md shadow-lg shadow-blue-200"></div>
                      <div className="w-24 h-8 bg-white border border-gray-200 rounded-md"></div>
                   </div>
                </div>
                <div className="absolute bottom-8 w-full px-12 flex gap-4">
                   <div className="w-1/3 h-24 bg-white rounded-lg shadow-md border border-gray-100 p-3">
                      <div className="w-8 h-8 bg-orange-100 rounded-full mb-2"></div>
                      <div className="w-16 h-2 bg-gray-200 rounded"></div>
                   </div>
                   <div className="w-1/3 h-24 bg-white rounded-lg shadow-md border border-gray-100 p-3">
                      <div className="w-8 h-8 bg-purple-100 rounded-full mb-2"></div>
                      <div className="w-16 h-2 bg-gray-200 rounded"></div>
                   </div>
                   <div className="w-1/3 h-24 bg-white rounded-lg shadow-md border border-gray-100 p-3">
                      <div className="w-8 h-8 bg-green-100 rounded-full mb-2"></div>
                      <div className="w-16 h-2 bg-gray-200 rounded"></div>
                   </div>
                </div>

              </div>
            </div>
            
            <div className="absolute -inset-4 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-[2rem] opacity-20 blur-2xl -z-10"></div>
          </div>
        </div>
      </section>

      {/* --- KEY FEATURES --- */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900">Everything You Need to Scale</h2>
          <p className="text-gray-500 mt-4">Packed with developer-friendly features.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2 bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col md:flex-row items-center gap-8">
             <div className="flex-1">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4 text-blue-600">
                   <Zap className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Performance First</h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                   Enigma Pro is optimized for Core Web Vitals. With lazy loading, code splitting, and next-gen format images, your site loads in under 1 second.
                </p>
             </div>
             <div className="w-full md:w-48 bg-gray-50 rounded-xl p-4 border border-gray-100">
                <div className="flex justify-between text-xs font-bold text-gray-500 mb-2">
                   <span>Score</span>
                   <span className="text-green-600">98/100</span>
                </div>
                <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden">
                   <div className="bg-green-500 h-full w-[98%]"></div>
                </div>
                <div className="mt-4 flex justify-between text-xs font-bold text-gray-500 mb-2">
                   <span>LCP</span>
                   <span className="text-green-600">0.8s</span>
                </div>
                <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden">
                   <div className="bg-green-500 h-full w-[95%]"></div>
                </div>
             </div>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
             <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-4 text-purple-600">
                <LayoutTemplate className="w-6 h-6" />
             </div>
             <h3 className="text-xl font-bold text-gray-900 mb-2">Drag & Drop</h3>
             <p className="text-gray-500 text-sm">
                Build pages visually without touching a line of code. Compatible with Elementor & Gutenberg.
             </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
             <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center mb-4 text-orange-600">
                <Palette className="w-6 h-6" />
             </div>
             <h3 className="text-xl font-bold text-gray-900 mb-2">Dark Mode Ready</h3>
             <p className="text-gray-500 text-sm">
                Automatically switches between light and dark themes based on user preference.
             </p>
          </div>

          <div className="md:col-span-2 bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
             <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-4 text-green-600">
                <Globe className="w-6 h-6" />
             </div>
             <h3 className="text-xl font-bold text-gray-900 mb-2">SEO Optimized Architecture</h3>
             <p className="text-gray-500 text-sm">
                Proper heading tags, schema markup, and semantic HTML5 structure ensure Google loves your website from Day 1.
             </p>
          </div>
        </div>
      </section>

      {/* --- PRICING & INCLUSIONS --- */}
      <section className="py-20 bg-blue-900 text-white">
        <div className="max-w-4xl mx-auto px-4 flex flex-col md:flex-row items-center gap-12">
           
           <div className="flex-1">
              <h2 className="text-3xl font-bold mb-6">Simple, One-Time Pricing</h2>
              <p className="text-blue-200 mb-8 text-lg">
                 Stop paying monthly subscriptions. Buy Enigma Pro once and own it forever.
              </p>
              <div className="space-y-4">
                 <div className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-blue-800 flex items-center justify-center"><Check className="w-4 h-4 text-cyan-400" /></div>
                    <span>Unlimited Projects</span>
                 </div>
                 <div className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-blue-800 flex items-center justify-center"><Check className="w-4 h-4 text-cyan-400" /></div>
                    <span>Lifetime Updates</span>
                 </div>
                 <div className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-blue-800 flex items-center justify-center"><Check className="w-4 h-4 text-cyan-400" /></div>
                    <span>Figma Design Files Included</span>
                 </div>
              </div>
           </div>

           <div className="w-full md:w-96 bg-white text-gray-900 p-8 rounded-3xl shadow-2xl relative">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-green-500 text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wide">
                 Best Value
              </div>
              <div className="text-center mb-6">
                 <span className="text-5xl font-extrabold text-gray-900">$49</span>
                 <p className="text-gray-400 text-sm mt-2">One-time payment</p>
              </div>
              
              {/* Buy Button in Card (Link Added) */}
              <Link 
                to="/contact" 
                className="w-full py-4 bg-blue-900 hover:bg-blue-800 text-white font-bold rounded-xl transition-all shadow-lg flex items-center justify-center gap-2 mb-4"
              >
                 <Download className="w-5 h-5" />
                 Buy Enigma Pro
              </Link>
              
              <p className="text-center text-xs text-gray-400">
                 Secure payment via Stripe/PayPal. <br /> 30-Day Money Back Guarantee.
              </p>
           </div>

        </div>
      </section>

      {/* --- FAQ SECTION --- */}
      <section className="py-20 max-w-3xl mx-auto px-4">
         <h2 className="text-2xl font-bold text-center mb-10 text-gray-900">Frequently Asked Questions</h2>
         <div className="space-y-4">
            {faqs.map((faq, index) => (
               <div key={index} className="border border-gray-200 rounded-xl bg-white overflow-hidden">
                  <button 
                     onClick={() => toggleFaq(index)}
                     className="w-full px-6 py-4 flex items-center justify-between text-left font-semibold text-gray-900 hover:bg-gray-50 transition-colors"
                  >
                     {faq.question}
                     {openFaq === index ? <ChevronUp className="w-5 h-5 text-gray-500" /> : <ChevronDown className="w-5 h-5 text-gray-500" />}
                  </button>
                  {openFaq === index && (
                     <div className="px-6 pb-4 pt-0 text-gray-600 text-sm leading-relaxed border-t border-gray-100 mt-2">
                        {faq.answer}
                     </div>
                  )}
               </div>
            ))}
         </div>
      </section>

      {/* --- CTA BOTTOM --- */}
      <section className="py-12 bg-gray-50 border-t border-gray-200 text-center">
         <p className="text-gray-600 mb-4">Questions? Talk to our creators.</p>
         <Link to="/contact" className="inline-flex items-center text-blue-600 font-bold hover:underline">
            <HelpCircle className="w-4 h-4 mr-2" />
            Contact Support
         </Link>
      </section>

    </div>
  );
};

export default EnigmaPro;