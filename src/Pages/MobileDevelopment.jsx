import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Smartphone, 
  Tablet, 
  Cpu, 
  Layers, 
  Globe, 
  Wifi, 
  ArrowRight,
  CheckCircle2,
  Code
} from 'lucide-react';

const MobileAppDevelopment = () => {
  return (
    <div className="bg-white font-sans">
      
      {/* --- HERO SECTION --- */}
      <div className="relative bg-blue-950 py-24 text-center text-white overflow-hidden">
        {/* Mobile Mockup Abstract Background */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2"></div>
        
        {/* Floating App Icons Effect */}
        <div className="absolute top-20 left-10 text-cyan-500 opacity-20 animate-bounce delay-700">
            <Smartphone className="w-16 h-16" />
        </div>
        <div className="absolute bottom-20 right-10 text-blue-400 opacity-20 animate-bounce delay-1000">
            <Tablet className="w-20 h-20" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4">
          <span className="text-cyan-400 font-bold tracking-widest uppercase text-sm border border-cyan-500/30 px-3 py-1 rounded-full">
            Mobile First Solutions
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold mt-6 mb-6 leading-tight">
            Turn Your Startup Idea Into a <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">
              Powerful Mobile App
            </span>
          </h1>
          <p className="text-blue-100 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            We build native and cross-platform mobile applications that users love. Seamless performance on iOS and Android, built for scale.
          </p>
        </div>
      </div>

      {/* --- STARTUP PITCH: WHY MOBILE? --- */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center gap-12">
          
          {/* Visual: Phone Mockup Representation */}
          <div className="w-full md:w-1/2 flex justify-center">
            <div className="relative w-64 h-[500px] bg-gray-900 rounded-[3rem] border-8 border-gray-800 shadow-2xl overflow-hidden">
               {/* Screen Content */}
               <div className="w-full h-full bg-white relative">
                  {/* Fake App Header */}
                  <div className="h-20 bg-blue-600 rounded-b-3xl absolute top-0 w-full z-10"></div>
                  
                  {/* Fake App Elements */}
                  <div className="pt-24 px-4 space-y-4">
                    <div className="h-32 bg-cyan-50 rounded-2xl animate-pulse"></div>
                    <div className="flex gap-2">
                        <div className="h-20 w-1/2 bg-gray-100 rounded-xl"></div>
                        <div className="h-20 w-1/2 bg-gray-100 rounded-xl"></div>
                    </div>
                    <div className="h-10 bg-gray-100 rounded-lg w-3/4"></div>
                    <div className="h-10 bg-gray-100 rounded-lg w-full"></div>
                    <div className="h-10 bg-gray-100 rounded-lg w-1/2"></div>
                  </div>

                  {/* Floating Notification */}
                  <div className="absolute bottom-10 left-4 right-4 bg-white p-3 rounded-xl shadow-lg border border-gray-100 flex items-center gap-3 animate-in fade-in slide-in-from-bottom-5 duration-700">
                     <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                        <CheckCircle2 className="w-5 h-5" />
                     </div>
                     <div>
                        <p className="text-xs font-bold text-gray-900">App Published</p>
                        <p className="text-[10px] text-gray-500">Ready for download</p>
                     </div>
                  </div>
               </div>
            </div>
          </div>

          {/* Text Content */}
          <div className="w-full md:w-1/2">
            <h2 className="text-3xl font-bold text-blue-900 mb-6">
              Be Where Your Customers Are
            </h2>
            <p className="text-gray-600 text-lg mb-6 leading-relaxed">
              For a modern startup, a website often isn't enough. You need to be in your user's pocket. 
            </p>
            <p className="text-gray-600 mb-8 leading-relaxed">
              At Quentova, we specialize in <strong>Cross-Platform Development</strong>. This means we write code once and deploy it to both iPhone and Android. This saves you 40-50% of the budget and time-perfect for launching your MVP fast.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="flex items-start gap-3">
                <div className="bg-cyan-100 p-2 rounded-lg text-cyan-600">
                   <Cpu className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">High Performance</h4>
                  <p className="text-sm text-gray-500">Lag-free experiences.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="bg-cyan-100 p-2 rounded-lg text-cyan-600">
                   <Wifi className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">Offline Mode</h4>
                  <p className="text-sm text-gray-500">Works without internet.</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* --- SERVICES GRID --- */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-blue-900">Our Mobile Expertise</h2>
            <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
              Whether you need a consumer app, a B2B platform, or an internal tool, we have the tech stack to build it.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            
            {/* Service 1: React Native / Flutter */}
            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-lg transition-all border border-gray-100 group">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors text-blue-600">
                <Layers className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Cross-Platform Apps</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                Using <strong>Flutter</strong> and <strong>React Native</strong> to build apps that look and feel native on both iOS and Android, but with a single codebase. Best for startups.
              </p>
            </div>

            {/* Service 2: iOS Native */}
            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-lg transition-all border border-gray-100 group">
              <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center mb-6 group-hover:bg-gray-800 group-hover:text-white transition-colors text-gray-800">
                {/* Apple Icon fallback using lucide Smartphone since pure brand icons aren't in Lucide */}
                <Smartphone className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Native iOS Development</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                Premium iPhone and iPad apps built with <strong>Swift</strong> and SwiftUI for maximum performance and leveraging Apple's latest features.
              </p>
            </div>

            {/* Service 3: Android Native */}
            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-lg transition-all border border-gray-100 group">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-6 group-hover:bg-green-600 group-hover:text-white transition-colors text-green-600">
                <Smartphone className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Native Android Apps</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                Robust apps for the diverse Android ecosystem using <strong>Kotlin</strong>. We ensure compatibility across thousands of device types.
              </p>
            </div>

            {/* Service 4: App UI/UX */}
            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-lg transition-all border border-gray-100 group">
              <div className="w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center mb-6 group-hover:bg-pink-600 group-hover:text-white transition-colors text-pink-600">
                <Tablet className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Mobile UI/UX Design</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                Designing thumb-friendly interfaces. We focus on gestures, navigation patterns, and micro-interactions that make apps addictive.
              </p>
            </div>

            {/* Service 5: App Maintenance */}
            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-lg transition-all border border-gray-100 group">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-6 group-hover:bg-orange-600 group-hover:text-white transition-colors text-orange-600">
                <Globe className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">App Store Deployment</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                We handle the headache of App Store and Play Store submission, ensuring your app meets all guidelines and gets approved fast.
              </p>
            </div>

            {/* Service 6: Custom Idea */}
            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-lg transition-all border border-gray-100 group flex flex-col justify-center items-center text-center border-dashed border-2 border-cyan-200 bg-cyan-50/30">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Got a Disruptive Idea?</h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-6">
                Uber for X? Airbnb for Y? We love building complex on-demand platforms.
              </p>
              <Link to="/contact" className="text-cyan-600 font-bold hover:underline flex items-center">
                Let's Build It <ArrowRight className="w-4 h-4 ml-1" />
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* --- TECH STACK BADGES --- */}
      <section className="py-16 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-gray-500 font-bold uppercase tracking-widest text-xs mb-8">
            Powered By Best-in-Class Tech
          </p>
          <div className="flex flex-wrap justify-center gap-4 md:gap-8 opacity-70">
            {['React Native', 'Flutter', 'Swift', 'Kotlin',  'Node.js', 'GraphQL'].map((tech) => (
              <span key={tech} className="px-4 py-2 bg-gray-100 rounded-md text-gray-600 font-semibold text-sm">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* --- CTA SECTION --- */}
      <section className="py-20 bg-blue-900 text-white relative overflow-hidden">
         {/* Decor */}
         <div className="absolute -left-20 -bottom-20 w-80 h-80 bg-cyan-500/20 rounded-full blur-3xl"></div>
         
         <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Launch on the App Store?
          </h2>
          <p className="text-blue-200 text-lg mb-8">
            Don't let your idea stay just an idea. Let's build a prototype and get it in the hands of users.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/contact" 
              className="px-8 py-4 bg-cyan-500 text-white font-bold rounded-lg shadow-lg hover:bg-cyan-400 transition-all hover:-translate-y-1 flex items-center justify-center gap-2"
            >
              <Smartphone className="w-5 h-5" />
              Build My App
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};

export default MobileAppDevelopment;