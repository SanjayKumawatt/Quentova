import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Brush, 
  Image as ImageIcon, 
  Layers, 
  Move, 
  Maximize2, 
  ShoppingCart, 
  Download,
  ChevronDown,
  ChevronUp,
  Aperture,
  PenTool
} from 'lucide-react';

const CreativePremium = () => {
  // FAQ Toggle State
  const [openFaq, setOpenFaq] = useState(null);

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const faqs = [
    {
      question: "Does it support video backgrounds?",
      answer: "Yes! You can add full-screen video backgrounds to any section or slider to make your portfolio pop."
    },
    {
      question: "Can I customize the fonts?",
      answer: "Absolutely. Creative Premium integrates with Google Fonts and Adobe Typekit, giving you access to 1000+ typefaces."
    },
    {
      question: "Is it optimized for retina screens?",
      answer: "Yes, all icons and layouts are SVG-based and high-resolution ready, ensuring your work looks crisp on Apple displays."
    }
  ];

  return (
    <div className="bg-white font-sans">
      
      {/* --- HERO SECTION (Dark Mode Vibe) --- */}
      <section className="relative pt-24 pb-20 lg:pt-32 lg:pb-28 overflow-hidden bg-neutral-900 text-white">
        {/* Abstract Art Background */}
        <div className="absolute top-0 left-0 w-full h-full opacity-20">
            <div className="absolute top-20 left-20 w-64 h-64 bg-lime-500 rounded-full blur-[80px] mix-blend-screen animate-pulse"></div>
            <div className="absolute bottom-20 right-20 w-80 h-80 bg-purple-600 rounded-full blur-[100px] mix-blend-screen"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neutral-800 border border-neutral-700 text-lime-400 text-xs font-bold uppercase tracking-widest mb-6">
            <Brush className="w-3 h-3" />
            For Artists & Designers
          </div>

          <h1 className="text-4xl md:text-7xl font-extrabold mb-6 leading-tight tracking-tight">
            Creative Premium <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-lime-400 to-emerald-400">
              Showcase Your Genius
            </span>
          </h1>
          
          <p className="text-neutral-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed font-light">
            A minimalist, typography-driven theme designed to put your work front and center. Perfect for portfolios, photography, and creative studios.
          </p>
          
          {/* --- ACTION BUTTONS --- */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Link 
              to="/contact" 
              className="px-8 py-4 bg-lime-500 hover:bg-lime-400 text-black font-bold rounded-full shadow-lg hover:shadow-lime-500/20 hover:-translate-y-1 transition-all flex items-center justify-center gap-2"
            >
              <ShoppingCart className="w-5 h-5" />
              Buy Now for $59
            </Link>
          </div>

          {/* --- BROWSER MOCKUP (Minimalist/Dark Style) --- */}
          <div className="relative max-w-5xl mx-auto">
            <div className="rounded-t-md border border-neutral-700 bg-neutral-800 shadow-2xl overflow-hidden">
              {/* Browser Header */}
              <div className="h-8 bg-neutral-900 border-b border-neutral-700 flex items-center px-4 space-x-2">
                <div className="flex space-x-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-neutral-600"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-neutral-600"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-neutral-600"></div>
                </div>
                <div className="flex-1 text-center">
                  <div className="bg-neutral-800 w-32 mx-auto h-4 rounded text-[10px] text-neutral-500 flex items-center justify-center font-mono uppercase tracking-widest">
                    creative.quentova.com
                  </div>
                </div>
              </div>
              
              {/* Theme Preview Content */}
              <div className="aspect-[16/9] bg-neutral-900 relative overflow-hidden">
                {/* Minimalist Layout Mockup */}
                <div className="w-full h-full p-8 flex flex-col justify-center items-center">
                    <div className="text-center space-y-4 mb-12">
                        <div className="text-xs font-bold text-lime-500 uppercase tracking-[0.3em]">Portfolio</div>
                        <div className="text-5xl font-black text-white leading-none">Visual<br/>Impact</div>
                    </div>
                    
                    {/* Masonry Grid Representation */}
                    <div className="w-full flex gap-4 h-40 items-start justify-center opacity-80">
                        <div className="w-1/4 h-32 bg-neutral-800 rounded-lg border border-neutral-700 hover:border-lime-500 transition-colors"></div>
                        <div className="w-1/4 h-40 bg-neutral-800 rounded-lg border border-neutral-700 hover:border-lime-500 transition-colors mt-8"></div>
                        <div className="w-1/4 h-24 bg-neutral-800 rounded-lg border border-neutral-700 hover:border-lime-500 transition-colors"></div>
                        <div className="w-1/4 h-36 bg-neutral-800 rounded-lg border border-neutral-700 hover:border-lime-500 transition-colors mt-4"></div>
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
          <h2 className="text-3xl font-bold text-neutral-900">Designed to Impress</h2>
          <p className="text-neutral-500 mt-4">Features that make your work stand out.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Feature 1: Masonry */}
          <div className="md:col-span-2 bg-neutral-50 p-8 rounded-none border border-neutral-200 flex flex-col md:flex-row items-center gap-8 group hover:border-neutral-400 transition-colors">
             <div className="flex-1">
                <div className="w-12 h-12 bg-black text-white flex items-center justify-center mb-4">
                   <Layers className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-neutral-900 mb-2">Smart Masonry Grid</h3>
                <p className="text-neutral-500 text-sm leading-relaxed">
                   No more cropping. Our intelligent grid adapts to your image's aspect ratio (Portrait or Landscape), ensuring your photography is displayed exactly as intended.
                </p>
             </div>
             {/* Visual */}
             <div className="w-full md:w-48 flex gap-2">
                <div className="flex-1 flex flex-col gap-2">
                    <div className="bg-neutral-300 h-12 w-full"></div>
                    <div className="bg-neutral-300 h-20 w-full"></div>
                </div>
                <div className="flex-1 flex flex-col gap-2 mt-4">
                    <div className="bg-neutral-300 h-20 w-full"></div>
                    <div className="bg-neutral-300 h-12 w-full"></div>
                </div>
             </div>
          </div>

          {/* Feature 2: Typography */}
          <div className="bg-white p-8 border border-neutral-200 hover:border-neutral-400 transition-colors">
             <div className="w-12 h-12 bg-lime-100 text-lime-700 flex items-center justify-center mb-4">
                <PenTool className="w-6 h-6" />
             </div>
             <h3 className="text-xl font-bold text-neutral-900 mb-2">Big Typography</h3>
             <p className="text-neutral-500 text-sm">
                Make a statement with bold, oversized headings and elegant serif fonts.
             </p>
          </div>

          {/* Feature 3: Smooth Scroll */}
          <div className="bg-white p-8 border border-neutral-200 hover:border-neutral-400 transition-colors">
             <div className="w-12 h-12 bg-purple-100 text-purple-700 flex items-center justify-center mb-4">
                <Move className="w-6 h-6" />
             </div>
             <h3 className="text-xl font-bold text-neutral-900 mb-2">Smooth Motion</h3>
             <p className="text-neutral-500 text-sm">
                Butter-smooth page transitions and parallax scrolling effects built-in.
             </p>
          </div>

          {/* Feature 4: Lightbox */}
          <div className="md:col-span-2 bg-neutral-900 text-white p-8 border border-neutral-800 flex flex-col md:flex-row items-center gap-8">
             <div className="flex-1">
                <div className="w-12 h-12 bg-lime-500 text-black flex items-center justify-center mb-4">
                   <Maximize2 className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-2">Immersive Lightbox</h3>
                <p className="text-neutral-400 text-sm leading-relaxed">
                   Clicking an image opens a distraction-free, full-screen gallery view that supports high-res zooming and swipe gestures on mobile.
                </p>
             </div>
             <div className="w-32 h-20 bg-neutral-800 border border-neutral-600 flex items-center justify-center rounded">
                <ImageIcon className="w-8 h-8 text-neutral-500" />
             </div>
          </div>

        </div>
      </section>

      {/* --- PRICING & VALUE --- */}
      <section className="py-20 bg-lime-50 border-t border-lime-200">
        <div className="max-w-5xl mx-auto px-4 flex flex-col md:flex-row gap-12 items-center">
           
           <div className="flex-1 space-y-6">
              <h2 className="text-3xl font-bold text-neutral-900">One Fee. Infinite Creativity.</h2>
              <p className="text-neutral-600 text-lg">
                 Design is priceless, but our theme is affordable. Get full access to all creative layouts.
              </p>
              
              <div className="grid grid-cols-2 gap-4">
                 {[
                    "Unlimited Use", "Dark/Light Mode", 
                    "Video Backgrounds", "Retina Ready", 
                    "Fast Support", "Clean Code"
                 ].map((item, i) => (
                    <div key={i} className="flex items-center gap-2">
                       <div className="w-2 h-2 bg-lime-500 rounded-full"></div>
                       <span className="text-neutral-700 font-medium font-mono text-sm uppercase">{item}</span>
                    </div>
                 ))}
              </div>
           </div>

           {/* Pricing Card */}
           <div className="w-full md:w-80 bg-white p-8 shadow-2xl border-4 border-black relative">
              <div className="text-center">
                 <p className="text-black uppercase text-xs font-bold tracking-widest mb-2">Creator License</p>
                 <span className="text-5xl font-black text-neutral-900">$59</span>
                 <p className="text-neutral-400 text-sm mt-2">No monthly fees</p>
              </div>
              
              <div className="my-8 border-t border-neutral-100"></div>

              <Link 
                to="/contact" 
                className="w-full py-4 bg-black hover:bg-neutral-800 text-white font-bold transition-all shadow-lg flex items-center justify-center gap-2"
              >
                 <Download className="w-5 h-5" />
                 Get Creative
              </Link>
           </div>

        </div>
      </section>

      {/* --- FAQ SECTION --- */}
      <section className="py-20 max-w-3xl mx-auto px-4">
         <h2 className="text-2xl font-bold text-center mb-10 text-neutral-900">Questions?</h2>
         <div className="space-y-4">
            {faqs.map((faq, index) => (
               <div key={index} className="border-b border-neutral-200 bg-transparent overflow-hidden">
                  <button 
                     onClick={() => toggleFaq(index)}
                     className="w-full px-6 py-4 flex items-center justify-between text-left font-bold text-neutral-900 hover:text-lime-600 transition-colors"
                  >
                     {faq.question}
                     {openFaq === index ? <ChevronUp className="w-5 h-5 text-neutral-500" /> : <ChevronDown className="w-5 h-5 text-neutral-500" />}
                  </button>
                  {openFaq === index && (
                     <div className="px-6 pb-4 pt-0 text-neutral-500 text-sm leading-relaxed mt-2">
                        {faq.answer}
                     </div>
                  )}
               </div>
            ))}
         </div>
      </section>

      {/* --- CTA BOTTOM --- */}
      <section className="py-12 bg-white border-t border-neutral-100 text-center">
         <p className="text-neutral-500 mb-4">Ready to show your work?</p>
         <Link to="/contact" className="inline-flex items-center text-black font-bold hover:underline">
            <Aperture className="w-4 h-4 mr-2" />
            Talk to Sales
         </Link>
      </section>

    </div>
  );
};

export default CreativePremium;