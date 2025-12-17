import React from 'react';
import { Link } from 'react-router-dom';
import { 
  ShoppingBag, 
  CreditCard, 
  TrendingUp, 
  Smartphone, 
  ShieldCheck, 
  Zap, 
  ArrowRight,
  Package
} from 'lucide-react';

const ECommerce = () => {
  return (
    <div className="bg-white font-sans">
      
      {/* --- HERO SECTION --- */}
      <div className="relative bg-blue-950 py-24 text-center text-white overflow-hidden">
        {/* Background Effects */}
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-cyan-500/10 rounded-full blur-3xl translate-x-1/3 -translate-y-1/3"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-3xl -translate-x-1/3 translate-y-1/3"></div>

        <div className="relative z-10 max-w-4xl mx-auto px-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-900/50 border border-cyan-500/30 text-cyan-400 text-xs font-bold uppercase tracking-widest mb-6">
            <ShoppingBag className="w-3 h-3" />
            Digital Retail Solutions
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight">
            Build a Store That <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">
              Never Sleeps
            </span>
          </h1>
          <p className="text-blue-100 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            We craft high-performance e-commerce experiences designed to convert visitors into loyal customers. Secure, scalable, and built for growth.
          </p>
        </div>
      </div>

      {/* --- THE REVENUE ENGINE (Visual Section) --- */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center gap-16">
          
          {/* Visual: Revenue Dashboard Mockup */}
          <div className="w-full md:w-1/2 flex justify-center">
            <div className="relative w-full max-w-md">
               {/* Main Card */}
               <div className="bg-white rounded-2xl shadow-2xl border border-gray-100 p-6 relative z-10">
                  
                  {/* Fake Graph Bars */}
                  <div className="flex items-end justify-between gap-2 h-32">
                     {[40, 60, 45, 70, 50, 80, 65, 90].map((h, i) => (
                        <div key={i} className="w-full bg-cyan-50 rounded-t-sm hover:bg-cyan-500 transition-colors group relative" style={{ height: `${h}%` }}>
                           {/* Tooltip on hover */}
                           <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-[10px] py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                              ${h}k Sales
                           </div>
                        </div>
                     ))}
                  </div>
               </div>

               {/* Floating Elements */}
               <div className="absolute -top-6 -right-6 bg-white p-4 rounded-xl shadow-lg border-l-4 border-purple-500 z-20 animate-bounce delay-700">
                  <div className="flex items-center gap-3">
                     <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                        <Package className="w-4 h-4" />
                     </div>
                     <div>
                        <p className="text-xs text-gray-500 font-bold">New Order</p>
                        <p className="text-gray-900 font-bold text-sm">Just Now</p>
                     </div>
                  </div>
               </div>
               
               {/* Background Glow */}
               <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-cyan-500/20 blur-3xl rounded-full -z-10"></div>
            </div>
          </div>

          {/* Text Content */}
          <div className="w-full md:w-1/2">
            <h2 className="text-3xl font-bold text-blue-900 mb-6">
              Stop Losing Sales to Bad UX
            </h2>
            <p className="text-gray-600 text-lg mb-6 leading-relaxed">
              69% of shopping carts are abandoned. Why? Slow loading speeds and complicated checkout processes.
            </p>
            <p className="text-gray-600 mb-8 leading-relaxed">
              At Quentova, we don't just build online catalogs; we build <strong>Sales Engines</strong>. Whether you are a D2C startup or a B2B supplier, we optimize every pixel to ensure a frictionless journey from "Add to Cart" to "Payment Successful."
            </p>
            
            <ul className="space-y-4">
              <li className="flex items-center text-gray-700">
                <div className="w-8 h-8 rounded-full bg-cyan-100 flex items-center justify-center mr-3 text-cyan-600">
                  <Zap className="w-4 h-4" />
                </div>
                <strong>Blazing Fast</strong> – Pages load in milliseconds.
              </li>
              <li className="flex items-center text-gray-700">
                <div className="w-8 h-8 rounded-full bg-cyan-100 flex items-center justify-center mr-3 text-cyan-600">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <strong>Secure Payments</strong> – PCI-compliant integrations.
              </li>
            </ul>
          </div>

        </div>
      </section>

      {/* --- SERVICES GRID --- */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-blue-900">E-Commerce Capabilities</h2>
            <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
              Choose the right tech stack for your business model. We support all major platforms.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            
            {/* Service 1 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-lg transition-all border border-gray-100 group">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-6 text-green-600">
                <ShoppingBag className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Shopify & WooCommerce</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                Need to launch fast? We build stunning, customized stores on the world's most popular platforms so you can start selling in days, not months.
              </p>
            </div>

            {/* Service 2 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-lg transition-all border border-gray-100 group">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-6 text-purple-600">
                <Zap className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Headless Commerce</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                For startups scaling up. We separate the frontend (React/Next.js) from the backend for Amazon-like speed and unlimited design freedom.
              </p>
            </div>

            {/* Service 3 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-lg transition-all border border-gray-100 group">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-6 text-blue-600">
                <CreditCard className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Payment Integrations</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                Seamlessly integrate Razorpay, Stripe, PayPal, or UPI. We ensure transactions are secure and the checkout flow is smooth.
              </p>
            </div>

            {/* Service 4 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-lg transition-all border border-gray-100 group">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-6 text-orange-600">
                <Smartphone className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Mobile Commerce (m-commerce)</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                Over 70% of sales happen on mobile. We build responsive stores and PWA apps that make buying on a phone effortless.
              </p>
            </div>

            {/* Service 5 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-lg transition-all border border-gray-100 group">
              <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center mb-6 text-yellow-600">
                <Package className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Inventory Management</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                Sync your stock in real-time. We integrate your store with ERPs or custom dashboards so you never oversell a product.
              </p>
            </div>

            {/* Service 6 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-lg transition-all border border-gray-100 group">
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-6 text-red-600">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Audit & Optimization</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                Already have a store but low sales? We audit your UX, speed, and SEO to identify conversion blockers and fix them.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* --- PLATFORMS BANNER --- */}
      <section className="py-16 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-gray-400 font-bold uppercase tracking-widest text-xs mb-8">
            We Build On
          </p>
          <div className="flex flex-wrap justify-center gap-6 md:gap-12 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
            <span className="text-xl font-bold text-gray-800">Shopify</span>
            <span className="text-xl font-bold text-purple-800">WooCommerce</span>
            <span className="text-xl font-bold text-orange-600">Magento</span>
            <span className="text-xl font-bold text-blue-600">BigCommerce</span>
            <span className="text-xl font-bold text-black">Next.js Commerce</span>
          </div>
        </div>
      </section>

      {/* --- CTA SECTION --- */}
      <section className="py-20 bg-cyan-900 text-white text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to scale your sales?
          </h2>
          <p className="text-cyan-100 text-lg mb-8 max-w-2xl mx-auto">
            Whether you are selling 10 products or 10,000, we have the architecture to handle your growth.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/contact" 
              className="px-8 py-4 bg-white text-cyan-900 font-bold rounded-lg shadow-lg hover:bg-cyan-50 transition-all hover:-translate-y-1 flex items-center justify-center gap-2"
            >
              Launch My Store <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};

export default ECommerce;