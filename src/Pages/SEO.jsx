import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Search, 
  BarChart2, 
  Globe, 
  Target, 
  TrendingUp, 
  FileText, 
  ArrowRight,
  MapPin
} from 'lucide-react';

const SEO = () => {
  return (
    <div className="bg-white font-sans">
      
      {/* --- HERO SECTION --- */}
      <div className="relative bg-white py-24 overflow-hidden">
        {/* Background Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        
        {/* Floating Abstract Elements */}
        <div className="absolute top-20 right-20 w-32 h-32 bg-green-100 rounded-full blur-3xl opacity-60 animate-pulse"></div>
        <div className="absolute bottom-20 left-20 w-64 h-64 bg-cyan-100 rounded-full blur-3xl opacity-60"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-green-50 text-green-600 text-xs font-bold uppercase tracking-wider mb-6 border border-green-200">
            <TrendingUp className="w-3 h-3 mr-2" />
            Organic Growth Engine
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold text-blue-900 leading-tight mb-6">
            Stop Being Invisible. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-500 to-cyan-500">
              Get Found First.
            </span>
          </h1>
          <p className="text-gray-600 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            Building a great product is only half the battle. We help startups dominate search results, drive qualified traffic, and turn visitors into customers without paid ads.
          </p>
        </div>
      </div>

      {/* --- REALITY CHECK SECTION --- */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center gap-16">
          
          {/* Visual: Simulated Search Result */}
          <div className="w-full md:w-1/2">
            <div className="relative bg-white p-6 rounded-xl shadow-2xl border border-gray-100 transform -rotate-1 hover:rotate-0 transition-transform duration-500">
               {/* Search Bar Mockup */}
               <div className="flex items-center bg-gray-50 rounded-full px-4 py-3 border border-gray-200 mb-6">
                  <Search className="w-4 h-4 text-gray-400 mr-3" />
                  <span className="text-gray-500 text-sm">Best startup services</span>
               </div>
               
               {/* Result 1 (Competitor - Faded) */}
               <div className="mb-6 opacity-40 blur-[1px]">
                  <div className="h-3 w-1/3 bg-gray-200 rounded mb-2"></div>
                  <div className="h-4 w-3/4 bg-gray-300 rounded mb-1"></div>
                  <div className="h-3 w-full bg-gray-100 rounded"></div>
               </div>

               {/* Result 2 (Quentova Client - Highlighted) */}
               <div className="p-4 bg-blue-50/50 rounded-lg border border-blue-100 relative">
                  <div className="absolute -left-3 top-4 bg-green-500 text-white text-[10px] font-bold px-2 py-0.5 rounded shadow">#1 RANK</div>
                  <div className="flex items-center gap-2 mb-1">
                     <div className="w-6 h-6 rounded-full bg-blue-900 flex items-center justify-center text-white text-xs font-bold">Y</div>
                     <span className="text-xs text-gray-500">yourstartup.com</span>
                  </div>
                  <h3 className="text-blue-700 text-lg font-medium hover:underline cursor-pointer">
                     The Best Solution for Your Problem
                  </h3>
                  <p className="text-gray-600 text-sm mt-1">
                     We solve X problem better than anyone else. Click here to see how our startup is changing the industry...
                  </p>
               </div>
            </div>
          </div>

          {/* Text Content */}
          <div className="w-full md:w-1/2">
            <h2 className="text-3xl font-bold text-blue-900 mb-6">
              SEO isn't magic. It's Math.
            </h2>
            <p className="text-gray-600 text-lg mb-6">
              Startups often burn money on ads because they don't want to wait for SEO. But ads stop working the moment you stop paying.
            </p>
            <p className="text-gray-600 mb-8">
              At Quentova, we focus on <strong>Technical SEO</strong> and <strong>High-Intent Content</strong>. We don't just target "high volume" keywords; we target keywords that actually convert into sales. We ensure Google understands exactly what your startup does.
            </p>
            
            <ul className="space-y-4">
              <li className="flex items-center text-gray-700">
                <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center mr-3 text-green-600">
                  <Target className="w-4 h-4" />
                </div>
                <strong>High Intent Targeting</strong> – Users ready to buy.
              </li>
              <li className="flex items-center text-gray-700">
                <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center mr-3 text-green-600">
                  <BarChart2 className="w-4 h-4" />
                </div>
                <strong>Transparent Reporting</strong> – No confusing jargon.
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* --- SERVICES GRID --- */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-blue-900">Comprehensive SEO Strategy</h2>
            <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
              We align your website's architecture with search engine algorithms to maximize visibility.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            
            {/* Card 1 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg transition-all group">
              <Search className="w-10 h-10 text-cyan-600 mb-6" />
              <h3 className="text-xl font-bold text-gray-900 mb-3">Technical Audit</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                We fix the engine under the hood. Crawl errors, broken links, slow load speeds, and sitemap issues that prevent Google from indexing you.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg transition-all group">
              <FileText className="w-10 h-10 text-green-600 mb-6" />
              <h3 className="text-xl font-bold text-gray-900 mb-3">On-Page Optimization</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                Optimizing meta tags, headers, and images tailored to your target keywords. We make every page relevant and readable.
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg transition-all group">
              <Globe className="w-10 h-10 text-blue-600 mb-6" />
              <h3 className="text-xl font-bold text-gray-900 mb-3">Link Building</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                Building authority through high-quality backlinks. We don't do spam; we focus on genuine partnerships and PR for your startup.
              </p>
            </div>

            {/* Card 4 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg transition-all group">
              <FileText className="w-10 h-10 text-orange-500 mb-6" />
              <h3 className="text-xl font-bold text-gray-900 mb-3">Content Strategy</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                Creating blogs and landing pages that answer your customers' questions. Content that educates, engages, and converts.
              </p>
            </div>

            {/* Card 5 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg transition-all group">
              <MapPin className="w-10 h-10 text-red-500 mb-6" />
              <h3 className="text-xl font-bold text-gray-900 mb-3">Local SEO</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                Dominate your local market. We optimize your Google My Business profile to ensure you show up when locals search for your services.
              </p>
            </div>

            {/* Card 6 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg transition-all group">
              <TrendingUp className="w-10 h-10 text-purple-600 mb-6" />
              <h3 className="text-xl font-bold text-gray-900 mb-3">Analytics & Reporting</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                We set up Google Analytics and Search Console properly. You get monthly reports showing growth, not just confusing numbers.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* --- CTA BOTTOM --- */}
      <section className="py-20 bg-blue-950 text-white text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-6">
            Want to know why you aren't ranking?
          </h2>
          <p className="text-blue-200 text-lg mb-8 max-w-2xl mx-auto">
            Get a free basic SEO audit of your website. We'll tell you exactly what's holding you back.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/contact" 
              className="px-8 py-4 bg-green-500 hover:bg-green-600 text-white font-bold rounded-lg shadow-lg transition-all hover:-translate-y-1 flex items-center justify-center gap-2"
            >
              Request Free Audit <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};

export default SEO;