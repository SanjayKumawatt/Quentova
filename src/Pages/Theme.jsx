import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Layout, 
  ShoppingCart, 
  ArrowRight, 
  Zap, 
  ShieldCheck, 
  Palette, 
  Briefcase, 
  MonitorPlay,
  Star
} from 'lucide-react';

const Themes = () => {

  // Data for Themes
  const themesList = [
    {
      id: "enigma-pro",
      title: "Enigma Pro",
      category: "SaaS & Startup",
      price: "$49",
      desc: "The ultimate multi-purpose theme for SaaS MVPs. High conversion landing pages included.",
      link: "/themes/enigma-pro",
      icon: <Zap className="w-8 h-8 text-purple-600" />,
      color: "bg-purple-50",
      badge: "Best Seller"
    },
    {
      id: "guardian-premium",
      title: "Guardian Premium",
      category: "Fintech & Corporate",
      price: "$59",
      desc: "Bank-grade security aesthetic. Perfect for legal firms, finance apps, and enterprise.",
      link: "/themes/guardian-premium",
      icon: <ShieldCheck className="w-8 h-8 text-amber-600" />,
      color: "bg-amber-50",
      badge: "New"
    },
    {
      id: "digicrew-premium",
      title: "Digicrew Premium",
      category: "Digital Agency",
      price: "$55",
      desc: "Vibrant and creative. Features portfolio grids and team sections for marketing agencies.",
      link: "/themes/digicrew-premium",
      icon: <MonitorPlay className="w-8 h-8 text-pink-600" />,
      color: "bg-pink-50",
      badge: null
    },
    {
      id: "creative-premium",
      title: "Creative Premium",
      category: "Portfolio & Art",
      price: "$59",
      desc: "Dark mode minimalist theme for photographers, designers, and visual artists.",
      link: "/themes/creative-premium",
      icon: <Palette className="w-8 h-8 text-lime-600" />,
      color: "bg-neutral-100", // Darker vibe
      badge: "Trending"
    },
    {
      id: "corporal-premium",
      title: "Corporal Premium",
      category: "Consulting & B2B",
      price: "$59",
      desc: "Clean, authoritative layout for consulting firms and business advisors.",
      link: "/themes/corporal-premium",
      icon: <Briefcase className="w-8 h-8 text-blue-600" />,
      color: "bg-blue-50",
      badge: null
    }
  ];

  return (
    <div className="bg-gray-50 font-sans">
      
      {/* --- HERO SECTION --- */}
      <div className="relative bg-blue-950 py-24 text-center text-white overflow-hidden">
        {/* Abstract Background */}
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="absolute top-20 right-20 w-64 h-64 bg-purple-500 rounded-full blur-[100px] opacity-40"></div>
        <div className="absolute bottom-20 left-20 w-64 h-64 bg-cyan-500 rounded-full blur-[100px] opacity-40"></div>

        <div className="relative z-10 max-w-4xl mx-auto px-4">
          <span className="inline-block py-1 px-3 rounded-full bg-blue-800 border border-blue-700 text-blue-200 text-xs font-bold uppercase tracking-widest mb-6">
            Premium Templates
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight">
            Launch Faster with <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">
              Battle-Tested Themes
            </span>
          </h1>
          <p className="text-blue-200 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            Stop building from scratch. Our premium themes are built on modern tech stacks (React/Next.js/WordPress) and optimized for speed, SEO, and conversion.
          </p>
        </div>
      </div>

      {/* --- THEME GRID --- */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Filter/Tabs (Visual Only for now) */}
        <div className="flex justify-center mb-12 flex-wrap gap-4">
            {['All Themes'].map((tab, i) => (
                <button key={i} className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${i === 0 ? 'bg-blue-900 text-white shadow-lg' : 'bg-white text-gray-500 hover:bg-gray-100 border border-gray-200'}`}>
                    {tab}
                </button>
            ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {themesList.map((theme) => (
            <Link 
              key={theme.id} 
              to={theme.link}
              className="group bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col"
            >
              {/* Thumbnail Area (Abstract) */}
              <div className={`h-48 ${theme.color} relative flex items-center justify-center overflow-hidden`}>
                 {/* Badge */}
                 {theme.badge && (
                     <div className="absolute top-4 right-4 bg-white/90 backdrop-blur text-gray-900 text-[10px] font-bold px-3 py-1 rounded-full shadow-sm flex items-center gap-1">
                         <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" /> {theme.badge}
                     </div>
                 )}
                 {/* Icon */}
                 <div className="transform group-hover:scale-110 transition-transform duration-500">
                     {theme.icon}
                 </div>
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col flex-grow">
                 <div className="flex justify-between items-start mb-2">
                    <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">{theme.category}</span>
                    <span className="text-lg font-bold text-blue-600">{theme.price}</span>
                 </div>
                 <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                    {theme.title}
                 </h3>
                 <p className="text-gray-500 text-sm leading-relaxed mb-6 flex-grow">
                    {theme.desc}
                 </p>
                 <div className="flex items-center text-sm font-bold text-gray-900 group-hover:text-blue-600 border-t border-gray-100 pt-4">
                    View Details <ArrowRight className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" />
                 </div>
              </div>
            </Link>
          ))}
          
          {/* Custom Dev Card (Filler) */}
          <Link 
              to="/contact"
              className="group bg-blue-900 rounded-2xl shadow-xl overflow-hidden hover:-translate-y-1 transition-all duration-300 flex flex-col justify-center items-center text-center p-8 text-white relative"
            >
              <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
              <div className="relative z-10">
                  <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mb-6 mx-auto">
                      <Layout className="w-8 h-8 text-cyan-400" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3">Need Custom?</h3>
                  <p className="text-blue-200 text-sm mb-6">
                      Don't see what you need? We build custom themes from scratch tailored to your brand.
                  </p>
                  <span className="px-6 py-2 bg-cyan-500 hover:bg-cyan-400 text-white font-bold rounded-lg transition-colors inline-flex items-center gap-2">
                      Get a Quote <ArrowRight className="w-4 h-4" />
                  </span>
              </div>
          </Link>

        </div>
      </section>

      {/* --- WHY CHOOSE US --- */}
      <section className="py-20 bg-white border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-12">Why Buy From Quentova?</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="p-6">
                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 text-green-600">
                        <Zap className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-bold mb-2">Performance Optimized</h3>
                    <p className="text-gray-500 text-sm">No bloatware. We write clean code that scores 90+ on Google PageSpeed.</p>
                </div>
                <div className="p-6">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4 text-blue-600">
                        <Briefcase className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-bold mb-2">One-Time Payment</h3>
                    <p className="text-gray-500 text-sm">Own the code forever. No monthly subscriptions or hidden renewal fees.</p>
                </div>
                <div className="p-6">
                    <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4 text-purple-600">
                        <ShoppingCart className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-bold mb-2">Developer Friendly</h3>
                    <p className="text-gray-500 text-sm">Built with standard tech stacks (React/WP) so any developer can extend it.</p>
                </div>
            </div>
        </div>
      </section>

    </div>
  );
};

export default Themes;