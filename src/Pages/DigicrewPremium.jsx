import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Briefcase, 
  Users, 
  Layers, 
  MonitorPlay, 
  Zap, 
  Award, 
  ShoppingCart, 
  Download,
  ChevronDown,
  ChevronUp,
  Image as ImageIcon,
  PenTool
} from 'lucide-react';

const DigicrewPremium = () => {
  // FAQ Toggle State
  const [openFaq, setOpenFaq] = useState(null);

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const faqs = [
    {
      question: "Is this compatible with Elementor?",
      answer: "Yes! Digicrew Premium is built specifically for Elementor, allowing you to drag and drop elements to create stunning portfolio layouts."
    },
    {
      question: "Does it include stock images?",
      answer: "The demo images are replaced with placeholders, but we provide a list of high-quality free stock photo resources used in the design."
    },
    {
      question: "Can I use it for a freelancer portfolio?",
      answer: "Absolutely. It has a 'Freelancer Mode' that switches the layout from a team-based agency view to a personal portfolio view."
    }
  ];

  return (
    <div className="bg-white font-sans">
      
      {/* --- HERO SECTION --- */}
      <section className="relative pt-24 pb-20 lg:pt-32 lg:pb-28 overflow-hidden bg-gray-900 text-white">
        {/* Creative Gradients */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-pink-600/20 rounded-full blur-[100px] translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-indigo-600/20 rounded-full blur-[100px] -translate-x-1/2 translate-y-1/2"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gray-800 border border-gray-700 text-pink-400 text-xs font-bold uppercase tracking-widest mb-6">
            <PenTool className="w-3 h-3" />
            For Creative Agencies
          </div>

          <h1 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight">
            Digicrew Premium <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-indigo-400">
              Scale Your Agency
            </span>
          </h1>
          
          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            The ultimate theme for digital agencies, marketing firms, and creative studios. Showcase your portfolio, manage your team, and close high-ticket clients.
          </p>
          
          {/* --- ACTION BUTTONS (Only Buy Now) --- */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Link 
              to="/contact" 
              className="px-8 py-4 bg-gradient-to-r from-pink-600 to-indigo-600 hover:from-pink-500 hover:to-indigo-500 text-white font-bold rounded-xl shadow-lg shadow-pink-500/25 hover:-translate-y-1 transition-all flex items-center justify-center gap-2"
            >
              <ShoppingCart className="w-5 h-5" />
              Buy Now for $55
            </Link>
          </div>

          {/* --- BROWSER MOCKUP (Creative/Portfolio Style) --- */}
          <div className="relative max-w-5xl mx-auto">
            <div className="rounded-t-2xl border border-gray-700 bg-gray-800 shadow-2xl overflow-hidden">
              {/* Browser Header */}
              <div className="h-10 bg-gray-900 border-b border-gray-700 flex items-center px-4 space-x-2">
                <div className="flex space-x-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-400"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                  <div className="w-3 h-3 rounded-full bg-green-400"></div>
                </div>
                <div className="flex-1 text-center">
                  <div className="bg-gray-800 w-1/3 mx-auto h-5 rounded text-[10px] text-gray-500 flex items-center justify-center font-mono">
                    digicrew.quentova.com
                  </div>
                </div>
              </div>
              
              {/* Theme Preview Content */}
              <div className="aspect-[16/9] bg-white relative overflow-hidden">
                {/* Agency Layout Mockup */}
                <div className="w-full h-full flex flex-col">
                    {/* Hero Area */}
                    <div className="w-full h-1/2 bg-gray-50 flex items-center justify-center p-8 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-pink-100 rounded-full blur-xl"></div>
                        <div className="text-center relative z-10 space-y-3">
                            <div className="w-64 h-8 bg-gray-900 mx-auto rounded"></div>
                            <div className="w-40 h-3 bg-gray-400 mx-auto rounded"></div>
                            <div className="w-24 h-8 bg-pink-500 mx-auto rounded mt-4"></div>
                        </div>
                    </div>
                    {/* Portfolio Grid */}
                    <div className="w-full h-1/2 bg-white p-6">
                        <div className="w-32 h-4 bg-gray-200 mb-4 rounded"></div>
                        <div className="grid grid-cols-4 gap-4">
                            <div className="aspect-square bg-gray-100 rounded-lg"></div>
                            <div className="aspect-square bg-gray-100 rounded-lg"></div>
                            <div className="aspect-square bg-gray-100 rounded-lg"></div>
                            <div className="aspect-square bg-gray-100 rounded-lg"></div>
                        </div>
                    </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- FEATURES GRID (Bento Style) --- */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900">Built for Growth</h2>
          <p className="text-gray-500 mt-4">Tools to help you sell your services better.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Feature 1: Portfolio */}
          <div className="md:col-span-2 bg-gray-50 p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col md:flex-row items-center gap-8">
             <div className="flex-1">
                <div className="w-12 h-12 bg-pink-100 rounded-xl flex items-center justify-center mb-4 text-pink-600">
                   <ImageIcon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Showcase Your Work</h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                   Includes 8+ different portfolio layouts (Grid, Masonry, Carousel) with case study templates. Let your work speak for itself.
                </p>
             </div>
             {/* Visual */}
             <div className="w-full md:w-48 grid grid-cols-2 gap-2 opacity-50">
                <div className="bg-gray-200 h-16 rounded-lg"></div>
                <div className="bg-gray-300 h-16 rounded-lg"></div>
                <div className="bg-gray-300 h-16 rounded-lg"></div>
                <div className="bg-gray-200 h-16 rounded-lg"></div>
             </div>
          </div>

          {/* Feature 2: Team */}
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
             <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center mb-4 text-indigo-600">
                <Users className="w-6 h-6" />
             </div>
             <h3 className="text-xl font-bold text-gray-900 mb-2">Team Sections</h3>
             <p className="text-gray-500 text-sm">
                Highlight your creative crew with stylish profile cards and social links.
             </p>
          </div>

          {/* Feature 3: Services */}
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
             <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-4 text-purple-600">
                <Briefcase className="w-6 h-6" />
             </div>
             <h3 className="text-xl font-bold text-gray-900 mb-2">Service Pricing</h3>
             <p className="text-gray-500 text-sm">
                Clean pricing tables to sell your monthly retainers or project packages.
             </p>
          </div>

          {/* Feature 4: Animation */}
          <div className="md:col-span-2 bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
             <div className="w-12 h-12 bg-yellow-100 rounded-xl flex items-center justify-center mb-4 text-yellow-600">
                <MonitorPlay className="w-6 h-6" />
             </div>
             <h3 className="text-xl font-bold text-gray-900 mb-2">Micro-Interactions</h3>
             <p className="text-gray-500 text-sm">
                Subtle hover effects and scroll animations that make your agency look premium and expensive without slowing down the site.
             </p>
          </div>

        </div>
      </section>

      {/* --- PRICING & VALUE --- */}
      <section className="py-20 bg-gray-50 border-t border-gray-200">
        <div className="max-w-5xl mx-auto px-4 flex flex-col md:flex-row gap-12 items-center">
           
           <div className="flex-1 space-y-6">
              <h2 className="text-3xl font-bold text-gray-900">One Theme, Unlimited Possibilities</h2>
              <p className="text-gray-600 text-lg">
                 Stop buying a new theme for every client. Digicrew is versatile enough to handle any creative niche.
              </p>
              
              <div className="grid grid-cols-2 gap-4">
                 {[
                    "Unlimited Domains", "Drag & Drop Builder", 
                    "Portfolio Filter", "Blog Layouts", 
                    "Contact Forms", "Google Fonts"
                 ].map((item, i) => (
                    <div key={i} className="flex items-center gap-2">
                       <Award className="w-5 h-5 text-pink-500" />
                       <span className="text-gray-700 font-medium">{item}</span>
                    </div>
                 ))}
              </div>
           </div>

           {/* Pricing Card */}
           <div className="w-full md:w-80 bg-white p-8 rounded-3xl shadow-xl border border-gray-100 relative">
              <div className="text-center">
                 <p className="text-pink-500 uppercase text-xs font-bold tracking-widest mb-2">Agency License</p>
                 <span className="text-5xl font-extrabold text-gray-900">$55</span>
                 <p className="text-gray-400 text-sm mt-2">One-time payment</p>
              </div>
              
              <div className="my-8 border-t border-gray-100"></div>

              <Link 
                to="/contact" 
                className="w-full py-4 bg-gray-900 hover:bg-gray-800 text-white font-bold rounded-xl transition-all shadow-lg flex items-center justify-center gap-2"
              >
                 <Download className="w-5 h-5" />
                 Get Digicrew
              </Link>
           </div>

        </div>
      </section>

      {/* --- FAQ SECTION --- */}
      <section className="py-20 max-w-3xl mx-auto px-4">
         <h2 className="text-2xl font-bold text-center mb-10 text-gray-900">Common Questions</h2>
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
      <section className="py-12 bg-white border-t border-gray-200 text-center">
         <p className="text-gray-600 mb-4">Want to see more examples?</p>
         <Link to="/contact" className="inline-flex items-center text-pink-600 font-bold hover:underline">
            <Layers className="w-4 h-4 mr-2" />
            Request Portfolio Demo
         </Link>
      </section>

    </div>
  );
};

export default DigicrewPremium;