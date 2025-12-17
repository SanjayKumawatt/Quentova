import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Code2, 
  Database, 
  Layout, 
  Smartphone, 
  Zap, 
  CheckCircle2, 
  ArrowRight,
  Server
} from 'lucide-react';

const WebDevelopment = () => {
  return (
    <div className="bg-white font-sans">
      
      {/* --- HERO SECTION --- */}
      <div className="relative bg-blue-950 py-24 text-center text-white overflow-hidden">
        {/* Abstract Tech Background */}
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
            <div className="absolute right-0 top-0 w-96 h-96 bg-cyan-500 rounded-full blur-[100px]"></div>
            <div className="absolute left-0 bottom-0 w-96 h-96 bg-blue-600 rounded-full blur-[100px]"></div>
        </div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-4">
          <span className="text-cyan-400 font-bold tracking-widest uppercase text-sm">
            Service Overview
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold mt-4 mb-6 leading-tight">
            Web Development for the <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">
              Modern Web
            </span>
          </h1>
          <p className="text-blue-100 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            We don't build legacy software. We build fast, scalable, and future-proof web applications using the latest technologies tailored for startups and growing businesses.
          </p>
        </div>
      </div>

      {/* --- INTRODUCTION: The Startup Pitch --- */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="w-full md:w-1/2">
            <h2 className="text-3xl font-bold text-blue-900 mb-6">
              Building Your Digital Foundation
            </h2>
            <p className="text-gray-600 text-lg mb-6 leading-relaxed">
              In today's digital-first world, your website is your headquarters. As a tech-focused startup, Quentova understands the need for speed, efficiency, and scalability.
            </p>
            <p className="text-gray-600 mb-6 leading-relaxed">
              We specialize in creating <strong>Minimum Viable Products (MVPs)</strong> for founders who need to launch fast, as well as complex enterprise web apps for businesses looking to modernize their operations. No bloatware, just clean code.
            </p>
            
            {/* Why Hire a Startup? (Selling Point) */}
            <div className="bg-cyan-50 p-6 rounded-xl border border-cyan-100">
              <h4 className="font-bold text-blue-900 mb-2 flex items-center gap-2">
                <Zap className="w-5 h-5 text-cyan-600" />
                The Quentova Advantage
              </h4>
              <p className="text-sm text-gray-700">
                Since we are a lean team, you get direct access to the developers building your product. No middle-men, faster turnaround, and 100% dedication to your project.
              </p>
            </div>
          </div>
          
          {/* Abstract Code Visual */}
          <div className="w-full md:w-1/2 relative">
             <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white bg-gray-900 min-h-[300px] flex items-center justify-center">
                <div className="text-left space-y-2 p-8 font-mono text-sm">
                  <div className="text-gray-400">// Building the future</div>
                  <div className="text-cyan-400">const <span className="text-white">yourProject</span> = <span className="text-purple-400">await</span> <span className="text-blue-400">Quentova.build</span>({'{'}</div>
                  <div className="pl-4 text-white">speed: <span className="text-green-400">'max'</span>,</div>
                  <div className="pl-4 text-white">technology: <span className="text-green-400">'latest'</span>,</div>
                  <div className="pl-4 text-white">scalable: <span className="text-purple-400">true</span></div>
                  <div className="text-cyan-400">{'}'});</div>
                  <div className="text-gray-500 animate-pulse">_</div>
                </div>
             </div>
             {/* Decor element */}
             <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-dots-pattern opacity-20"></div>
          </div>
        </div>
      </section>

      {/* --- WHAT WE OFFER (Capabilities) --- */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-cyan-600 font-bold uppercase tracking-wider text-sm">Capabilities</span>
            <h2 className="text-3xl font-bold text-blue-900 mt-2">Web Solutions We Engineer</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            
            {/* Service 1 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-lg transition-all border border-gray-100 group">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-6 group-hover:bg-blue-900 group-hover:text-white transition-colors text-blue-900">
                <Layout className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Custom Websites</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                Tailor-made websites that reflect your brand identity. Perfect for businesses needing a unique presence without the limitations of templates.
              </p>
            </div>

            {/* Service 2 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-lg transition-all border border-gray-100 group">
              <div className="w-12 h-12 bg-cyan-100 rounded-lg flex items-center justify-center mb-6 group-hover:bg-cyan-600 group-hover:text-white transition-colors text-cyan-600">
                <Smartphone className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Progressive Web Apps (PWA)</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                Websites that behave like mobile apps. Fast, installable, and capable of working offline. Great for user retention.
              </p>
            </div>

            {/* Service 3 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-lg transition-all border border-gray-100 group">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-6 group-hover:bg-purple-600 group-hover:text-white transition-colors text-purple-600">
                <Code2 className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">SaaS Product Development</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                Building complex dashboard, membership platforms, and software tools from scratch for startup founders.
              </p>
            </div>

            {/* Service 4 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-lg transition-all border border-gray-100 group">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-6 group-hover:bg-green-600 group-hover:text-white transition-colors text-green-600">
                <Server className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">API Development & Integration</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                Secure REST and GraphQL APIs to connect your website with mobile apps, payment gateways, or third-party services.
              </p>
            </div>

            {/* Service 5 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-lg transition-all border border-gray-100 group">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-6 group-hover:bg-orange-600 group-hover:text-white transition-colors text-orange-600">
                <Database className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">CMS Development</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                We work with WordPress, Strapi, and headless CMS solutions to give you full control over your content.
              </p>
            </div>

             {/* Service 6 */}
             <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-lg transition-all border border-gray-100 group flex flex-col justify-center items-center text-center border-dashed border-2 border-gray-300">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Have a Custom Idea?</h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-6">
                We love solving new problems. Let's discuss your unique requirement.
              </p>
              <Link to="/contact" className="text-cyan-600 font-bold hover:underline flex items-center">
                Talk to us <ArrowRight className="w-4 h-4 ml-1" />
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* --- TECH STACK (Showing expertise without claiming projects) --- */}
      <section className="py-20 bg-blue-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-8">Our Technology Stack</h2>
          <p className="text-blue-200 max-w-2xl mx-auto mb-12">
            We use the industry's most reliable and modern frameworks to ensure your website is fast, secure, and easy to maintain.
          </p>
          
          <div className="flex flex-wrap justify-center gap-4 md:gap-6">
            {['React.js', 'Next.js', 'Node.js', 'Tailwind CSS', 'MongoDB', 'PostgreSQL', 'Express', 'Redux', 'TypeScript', 'WordPress'].map((tech) => (
              <span key={tech} className="px-6 py-3 bg-blue-800/50 rounded-full border border-blue-700 text-cyan-300 font-medium hover:bg-cyan-500 hover:text-white hover:border-cyan-500 transition-all cursor-default">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* --- CTA SECTION --- */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-blue-900 mb-6">
            Ready to Build Your MVP or Website?
          </h2>
          <p className="text-gray-600 text-lg mb-8">
            Start your journey with a team that is hungry for your success. Let's turn your concept into code today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/contact" 
              className="px-8 py-4 bg-cyan-600 text-white font-bold rounded-lg shadow-lg hover:bg-cyan-500 transition-all hover:-translate-y-1"
            >
              Get a Free Quote
            </Link>
            <Link 
              to="/services" 
              className="px-8 py-4 bg-white text-blue-900 border-2 border-blue-900 font-bold rounded-lg hover:bg-blue-50 transition-all"
            >
              View Other Services
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};

export default WebDevelopment;