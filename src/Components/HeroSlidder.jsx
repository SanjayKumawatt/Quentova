import React from 'react';
import { ArrowRight, CheckCircle, Code, Rocket } from 'lucide-react';
import { Link } from 'react-router-dom';
import img from "../assets/hero.avif";

const Hero = () => {
  return (
    <section className="relative w-full bg-gradient-to-br from-white via-cyan-50/30 to-white overflow-hidden">
      
      {/* Background Decor (Subtle Blobs) - Fixed to prevent scrollbar */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-cyan-100/40 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-blue-100/40 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-20 md:pt-20 md:pb-28">
        <div className="flex flex-col md:flex-row items-center gap-12 lg:gap-20">
          
          {/* --- LEFT CONTENT (Text) --- */}
          <div className="w-full md:w-1/2 text-center md:text-left z-10">
            
            

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-blue-900 leading-tight mb-6">
              From Vision to <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-500 to-blue-600">
                Scalable Software
              </span>
            </h1>

            <p className="text-lg text-gray-600 mb-8 leading-relaxed max-w-lg mx-auto md:mx-0">
              At Quentova Private Limited, we deliver practical IT solutions designed for agility and growth. As a technology startup, we specialize in web development, cloud-based systems, and digital transformation services that support businesses in their early and growth stages.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Link 
                to="/contact" 
                className="px-8 py-4 rounded-lg bg-blue-900 text-white font-bold text-lg shadow-lg hover:bg-blue-800 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                Start Your Project
              </Link>
              <Link 
                to="/services" 
                className="px-8 py-4 rounded-lg bg-white text-blue-900 border-2 border-blue-100 font-bold text-lg hover:border-blue-900 hover:bg-blue-50 transition-all duration-300 flex items-center justify-center gap-2 group"
              >
                View Services
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            {/* Trust Points (Mini feature list) */}
            <div className="mt-10 pt-8 border-t border-gray-100 flex flex-wrap justify-center md:justify-start gap-6 text-sm text-gray-500 font-medium">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-cyan-500" />
                <span>Agile Development</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-cyan-500" />
                <span>Clean Code Architecture</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-cyan-500" />
                <span>Scalable Solutions</span>
              </div>
            </div>
          </div>

          {/* --- RIGHT CONTENT (Image & Visuals) --- */}
          <div className="w-full md:w-1/2 relative flex justify-center z-10">
            
            {/* Main Circular Image Container */}
            <div className="relative w-[300px] h-[300px] md:w-[450px] md:h-[450px]">
              
              {/* Spinning Dashed Border (Slow & Subtle) */}
              <div className="absolute inset-0 border-2 border-dashed border-cyan-300 rounded-full animate-[spin_20s_linear_infinite]"></div>
              
              {/* The Image Itself */}
              <div className="absolute inset-4 rounded-full overflow-hidden border-[8px] border-white shadow-2xl bg-white">
                <img 
                  src={img} 
                  alt="Team working on startup project" 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>

              

              

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;