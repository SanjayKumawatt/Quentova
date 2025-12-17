import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Palette, 
  Layers, 
  Smartphone, 
  PenTool, 
  LayoutTemplate, 
  MousePointer2, 
  Eye,
  ArrowRight,
  Figma
} from 'lucide-react';

const WebDesign = () => {
  return (
    <div className="bg-white font-sans">
      
      {/* --- HERO SECTION (Creative Vibe) --- */}
      <div className="relative bg-white py-24 overflow-hidden">
        {/* Creative Background Blobs */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-cyan-50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 opacity-70"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-50 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 opacity-70"></div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block py-1 px-3 rounded-full bg-cyan-100 text-cyan-700 text-xs font-bold tracking-widest uppercase mb-4">
            UI/UX & Brand Identity
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold text-blue-900 leading-tight mb-6">
            Designing Interfaces That <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-500 to-blue-600">
              Tell Your Story
            </span>
          </h1>
          <p className="text-gray-600 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            We blend aesthetics with usability. From wireframes to pixel-perfect prototypes, we craft digital experiences that engage users and build brand trust.
          </p>
        </div>
      </div>

      {/* --- PHILOSOPHY SECTION (Why Design Matters) --- */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          
          {/* Abstract Design Visual */}
          <div className="relative">
            <div className="relative bg-gray-900 rounded-2xl p-2 shadow-2xl transform -rotate-2 hover:rotate-0 transition-transform duration-500">
               {/* Mockup Frame */}
               <div className="bg-white rounded-xl overflow-hidden h-[400px] relative">
                  {/* Fake UI Header */}
                  <div className="h-12 bg-gray-100 border-b flex items-center px-4 space-x-2">
                    <div className="w-3 h-3 rounded-full bg-red-400"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                    <div className="w-3 h-3 rounded-full bg-green-400"></div>
                  </div>
                  {/* Fake UI Body */}
                  <div className="p-8 space-y-4">
                    <div className="w-1/3 h-8 bg-gray-200 rounded animate-pulse"></div>
                    <div className="w-full h-32 bg-cyan-50 rounded-lg border-2 border-dashed border-cyan-200 flex items-center justify-center text-cyan-400 font-mono text-sm">
                      [ Hero Section Area ]
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                      <div className="h-20 bg-gray-100 rounded"></div>
                      <div className="h-20 bg-gray-100 rounded"></div>
                      <div className="h-20 bg-gray-100 rounded"></div>
                    </div>
                  </div>
                  {/* Cursor Icon Overlay */}
                  <div className="absolute bottom-10 right-10 bg-black text-white px-3 py-1 rounded-full text-xs flex items-center shadow-lg animate-bounce">
                    <MousePointer2 className="w-3 h-3 mr-1" />
                    User Click
                  </div>
               </div>
            </div>
            {/* Background Accent */}
            <div className="absolute -z-10 top-10 -right-10 w-full h-full bg-cyan-100 rounded-2xl"></div>
          </div>

          {/* Text Content */}
          <div>
            <h2 className="text-3xl font-bold text-blue-900 mb-6">
              More Than Just Pretty Pixels
            </h2>
            <p className="text-gray-600 text-lg mb-6">
              In the startup world, <strong>User Experience (UX)</strong> is your competitive advantage. If users can't figure out your product in seconds, they leave.
            </p>
            <p className="text-gray-600 mb-8">
              At Quentova, we design with a "User-First" mindset. We don't just decorate; we solve problems. We create intuitive user flows that guide your visitors effortlessly from "Landing" to "Checkout".
            </p>
            
            <ul className="space-y-4">
              <li className="flex items-center text-gray-700">
                <div className="w-8 h-8 rounded-full bg-cyan-100 flex items-center justify-center mr-3 text-cyan-600">
                  <Eye className="w-4 h-4" />
                </div>
                <strong>Visual Hierarchy</strong> – Guiding the eye to what matters.
              </li>
              <li className="flex items-center text-gray-700">
                <div className="w-8 h-8 rounded-full bg-cyan-100 flex items-center justify-center mr-3 text-cyan-600">
                  <Smartphone className="w-4 h-4" />
                </div>
                <strong>Mobile-First</strong> – Perfect experience on every screen.
              </li>
              <li className="flex items-center text-gray-700">
                <div className="w-8 h-8 rounded-full bg-cyan-100 flex items-center justify-center mr-3 text-cyan-600">
                  <Layers className="w-4 h-4" />
                </div>
                <strong>Design Systems</strong> – Consistent branding everywhere.
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* --- SERVICES GRID --- */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-blue-900">Design Services</h2>
            <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
              Comprehensive design solutions to take your idea from a napkin sketch to a fully clickable prototype.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg transition-all group">
              <Palette className="w-10 h-10 text-purple-500 mb-6 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-bold text-gray-900 mb-3">UI Design</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                Creating stunning visual interfaces with modern typography, color psychology, and clean layouts that reflect your brand's personality.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg transition-all group">
              <LayoutTemplate className="w-10 h-10 text-blue-500 mb-6 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-bold text-gray-900 mb-3">Wireframing & UX</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                Structuring your website's blueprint before a single pixel is colored. We focus on user flow, information architecture, and functionality.
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg transition-all group">
              <PenTool className="w-10 h-10 text-pink-500 mb-6 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-bold text-gray-900 mb-3">Logo & Branding</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                Designing memorable logos and brand guidelines (colors, fonts, voice) that give your startup a professional identity from Day 1.
              </p>
            </div>

            {/* Card 4 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg transition-all group">
              <MousePointer2 className="w-10 h-10 text-cyan-500 mb-6 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-bold text-gray-900 mb-3">Interactive Prototypes</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                High-fidelity, clickable prototypes that simulate the real app experience. Perfect for pitching to investors before coding begins.
              </p>
            </div>

            {/* Card 5 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg transition-all group">
              <Smartphone className="w-10 h-10 text-green-500 mb-6 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-bold text-gray-900 mb-3">Mobile App Design</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                Designing intuitive screens for iOS and Android apps, following Human Interface Guidelines and Material Design standards.
              </p>
            </div>

            {/* Card 6 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg transition-all group">
              <Layers className="w-10 h-10 text-orange-500 mb-6 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-bold text-gray-900 mb-3">Design Systems</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                Building a library of reusable components (buttons, inputs, cards) to ensure your product remains consistent as it scales.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* --- TOOLS WE USE (Instead of Tech Stack) --- */}
      <section className="py-20 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-cyan-600 font-bold uppercase tracking-widest text-sm mb-6">
            Our Design Arsenal
          </p>
          <div className="flex flex-wrap justify-center gap-8 md:gap-12 items-center grayscale hover:grayscale-0 transition-all duration-500">
            {/* Tool 1: Figma */}
            <div className="flex flex-col items-center gap-2 group">
               <div className="w-16 h-16 bg-gray-50 rounded-xl flex items-center justify-center group-hover:bg-purple-50 transition-colors">
                 {/* Lucide doesn't have Figma icon, using text or generic shape, but let's try a custom SVG approach or just text for simplicity in React icons context if needed, but here's a text fallback style */}
                 <span className="font-bold text-2xl text-purple-600">Fg</span>
               </div>
               <span className="text-sm font-medium text-gray-500">Figma</span>
            </div>

            {/* Tool 2: Adobe XD */}
            <div className="flex flex-col items-center gap-2 group">
               <div className="w-16 h-16 bg-gray-50 rounded-xl flex items-center justify-center group-hover:bg-pink-50 transition-colors">
                 <span className="font-bold text-2xl text-pink-600">Xd</span>
               </div>
               <span className="text-sm font-medium text-gray-500">Adobe XD</span>
            </div>

            {/* Tool 3: Illustrator */}
            <div className="flex flex-col items-center gap-2 group">
               <div className="w-16 h-16 bg-gray-50 rounded-xl flex items-center justify-center group-hover:bg-orange-50 transition-colors">
                 <span className="font-bold text-2xl text-orange-600">Ai</span>
               </div>
               <span className="text-sm font-medium text-gray-500">Illustrator</span>
            </div>

            {/* Tool 4: Photoshop */}
            <div className="flex flex-col items-center gap-2 group">
               <div className="w-16 h-16 bg-gray-50 rounded-xl flex items-center justify-center group-hover:bg-blue-50 transition-colors">
                 <span className="font-bold text-2xl text-blue-600">Ps</span>
               </div>
               <span className="text-sm font-medium text-gray-500">Photoshop</span>
            </div>
          </div>
        </div>
      </section>

      {/* --- CTA SECTION --- */}
      <section className="py-20 bg-blue-950 text-white text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-6">
            Does your website look like it’s from 2010?
          </h2>
          <p className="text-blue-200 text-lg mb-8 max-w-2xl mx-auto">
            Let's give your brand the modern facelift it deserves. Great design isn't an expense; it's an investment that pays off in user trust.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/contact" 
              className="px-8 py-4 bg-cyan-500 text-white font-bold rounded-lg shadow-lg hover:bg-cyan-400 transition-all hover:-translate-y-1"
            >
              Start Designing
            </Link>
            <Link 
              to="/services/web-development" 
              className="px-8 py-4 bg-transparent border border-cyan-500 text-cyan-400 font-bold rounded-lg hover:bg-cyan-950 transition-all"
            >
              See Development
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};

export default WebDesign;