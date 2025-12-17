import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Layout, 
  ShoppingCart, 
  Database, 
  Zap, 
  Settings, 
  Globe, 
  ArrowRight,
  MonitorPlay,
  FileCode
} from 'lucide-react';

const WordPress = () => {
  return (
    <div className="bg-white font-sans">
      
      {/* --- HERO SECTION --- */}
      <div className="relative bg-blue-950 py-24 text-center text-white overflow-hidden">
        {/* Background Patterns */}
        <div className="absolute top-0 left-0 w-full h-full opacity-5 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:20px_20px]"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500 rounded-full blur-[100px] opacity-20"></div>

        <div className="relative z-10 max-w-4xl mx-auto px-4">
          <span className="text-cyan-400 font-bold tracking-widest uppercase text-sm border-b border-cyan-400 pb-1">
            CMS & E-Commerce
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold mt-6 mb-6 leading-tight">
            WordPress Development <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
              Beyond the Basics
            </span>
          </h1>
          <p className="text-blue-100 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            We don't just install themes. We engineer high-performance, secure, and scalable WordPress solutions that give you full control over your content.
          </p>
        </div>
      </div>

      {/* --- THE STARTUP PITCH (Why WP?) --- */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center gap-16">
          
          {/* Visual: Gutenberg / Admin Editor Mockup */}
          <div className="w-full md:w-1/2">
             <div className="relative rounded-xl bg-gray-100 border border-gray-200 shadow-2xl p-2 transform rotate-2 hover:rotate-0 transition-transform duration-500">
                {/* Browser/Editor Header */}
                <div className="bg-white border-b border-gray-200 p-3 flex items-center space-x-2 rounded-t-lg">
                    <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                    <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                    <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                    <div className="ml-4 text-xs text-gray-400 font-mono">wp-admin / edit-post.php</div>
                </div>
                {/* Editor Content */}
                <div className="bg-white p-6 h-[300px] overflow-hidden relative">
                    <div className="w-3/4 h-8 bg-gray-100 rounded mb-6 animate-pulse"></div>
                    <div className="flex gap-4 mb-4">
                        <div className="w-full h-32 bg-cyan-50 border border-cyan-100 rounded-lg flex items-center justify-center text-cyan-600 font-medium">
                            Custom Block
                        </div>
                        <div className="w-full h-32 bg-gray-50 border border-gray-100 rounded-lg"></div>
                    </div>
                    <div className="w-full h-4 bg-gray-100 rounded mb-2"></div>
                    <div className="w-5/6 h-4 bg-gray-100 rounded mb-2"></div>
                    
                    {/* Floating Cursor/Label */}
                    <div className="absolute bottom-10 right-10 bg-blue-900 text-white text-xs px-3 py-1 rounded shadow-lg">
                        Easy to Edit
                    </div>
                </div>
             </div>
          </div>

          {/* Text Content */}
          <div className="w-full md:w-1/2">
            <h2 className="text-3xl font-bold text-blue-900 mb-6">
              You Should Own Your Platform
            </h2>
            <p className="text-gray-600 text-lg mb-6 leading-relaxed">
              Startups need agility. You shouldn't have to call a developer every time you want to change a comma on your landing page.
            </p>
            <p className="text-gray-600 mb-8 leading-relaxed">
              Quentova builds WordPress sites that are **built to be managed**. We use modern workflows (like Headless WP or Custom Gutenberg Blocks) to ensure your site is fast, secure, and incredibly easy for your marketing team to update.
            </p>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="border-l-4 border-cyan-500 pl-4">
                <h4 className="font-bold text-gray-900">Custom Fields (ACF)</h4>
                <p className="text-xs text-gray-500">Structured data, no broken layouts.</p>
              </div>
              <div className="border-l-4 border-blue-900 pl-4">
                <h4 className="font-bold text-gray-900">Headless Ready</h4>
                <p className="text-xs text-gray-500">Decoupled frontend for speed.</p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* --- SERVICES GRID --- */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-blue-900">WordPress Services</h2>
            <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
              From simple brochures to complex e-commerce engines, we scale WordPress to meet your ambition.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            
            {/* Service 1 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-lg transition-all border border-gray-100 group">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-6 text-blue-900">
                <Layout className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Custom Theme Development</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                We don't just buy a template and change the logo. We code pixel-perfect, lightweight themes from scratch that match your unique brand identity.
              </p>
            </div>

            {/* Service 2 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-lg transition-all border border-gray-100 group">
              <div className="w-12 h-12 bg-cyan-100 rounded-lg flex items-center justify-center mb-6 text-cyan-600">
                <ShoppingCart className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">WooCommerce Solutions</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                Turn your site into a selling machine. Custom checkout flows, payment gateway integrations, and inventory management systems.
              </p>
            </div>

            {/* Service 3 (Advanced/Startup specific) */}
            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-lg transition-all border border-gray-100 group">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-6 text-purple-600">
                <Zap className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Headless WordPress</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                The future is here. We use WordPress as a backend API and build a blazing fast React/Next.js frontend for ultimate performance.
              </p>
            </div>

            {/* Service 4 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-lg transition-all border border-gray-100 group">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-6 text-orange-600">
                <FileCode className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Plugin Development</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                Need a feature that doesn't exist? We write clean, secure custom plugins to extend your website's functionality without the bloat.
              </p>
            </div>

            {/* Service 5 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-lg transition-all border border-gray-100 group">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-6 text-green-600">
                <MonitorPlay className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Performance Optimization</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                Is your WP site slow? We optimize database queries, caching, and assets to ensure you pass Core Web Vitals with flying colors.
              </p>
            </div>

            {/* Service 6 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-lg transition-all border border-gray-100 group">
              <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center mb-6 text-gray-600">
                <Settings className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Migration & Maintenance</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                Moving from Wix or Squarespace? We handle the migration seamlessly and provide ongoing support to keep your site secure.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* --- CTA SECTION --- */}
      <section className="py-20 bg-white border-t border-gray-100">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-blue-900 mb-6">
            Need a website you can actually manage?
          </h2>
          <p className="text-gray-600 text-lg mb-8">
            Get the power of enterprise development with the ease of WordPress. Perfect for marketing teams and founders.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/contact" 
              className="px-8 py-4 bg-blue-900 text-white font-bold rounded-lg shadow-lg hover:bg-blue-800 transition-all hover:-translate-y-1 flex items-center justify-center gap-2"
            >
              Start Your Project <ArrowRight className="w-4 h-4" />
            </Link>
            <Link 
              to="/themes" 
              className="px-8 py-4 bg-white text-blue-900 border border-blue-200 font-bold rounded-lg hover:border-blue-900 transition-all"
            >
              Check Our Themes
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};

export default WordPress;