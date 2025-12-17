import React from 'react';
import { ArrowRight, CheckCircle2, Users, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import img from "../assets/about.jpg";

const AboutSection = () => {
  return (
    <section className="py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center gap-12 lg:gap-20">
          
          {/* --- LEFT SIDE: IMAGE --- */}
          <div className="w-full md:w-1/2 relative group">
            {/* Background Decor Blob */}
            <div className="absolute -top-4 -left-4 w-full h-full bg-cyan-100 rounded-2xl transform -rotate-2 transition-transform group-hover:rotate-0 duration-500"></div>
            <div className="absolute -bottom-4 -right-4 w-full h-full bg-blue-50 rounded-2xl transform rotate-2 transition-transform group-hover:rotate-0 duration-500"></div>
            
            {/* Main Image */}
            <div className="relative rounded-2xl overflow-hidden shadow-xl">
              <img 
                src={img}
                alt="Quentova Team Collaborating" 
                className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
              />
              
              {/* Overlay Gradient for better text readability if needed, or aesthetic */}
              <div className="absolute inset-0 bg-blue-900/10 mix-blend-multiply"></div>
            </div>

            {/* Experience/Stat Badge */}
            <div className="absolute bottom-6 left-6 bg-white/90 backdrop-blur-sm p-4 rounded-xl shadow-lg border-l-4 border-cyan-500 hidden sm:block">
              <div className="flex items-center gap-3">
                <div className="bg-cyan-100 p-2 rounded-full">
                  <Users className="w-6 h-6 text-cyan-700" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 font-bold uppercase">Dedicated Team</p>
                  <p className="text-blue-900 font-bold">Client-First Approach</p>
                </div>
              </div>
            </div>
          </div>

          {/* --- RIGHT SIDE: CONTENT --- */}
          <div className="w-full md:w-1/2">
            {/* Section Header */}
            <h4 className="text-cyan-600 font-bold uppercase tracking-widest text-sm mb-2">
              Who We Are
            </h4>
            <h2 className="text-3xl md:text-4xl font-extrabold text-blue-900 mb-6 leading-tight">
              About <span className="text-cyan-600">QUENTOVA</span>
            </h2>
            
            {/* Startup Focused Copy */}
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              We aren't just another dev shop. We are a team of problem solvers helping startups and ambitious businesses build scalable digital products.
            </p>
            
            <p className="text-gray-600 mb-8 leading-relaxed">
              At Quentova Private Limited, we deliver practical IT solutions designed for agility and growth. As a technology startup, we specialize in web development, cloud-based systems, and digital transformation services that support businesses in their early and growth stages.
            </p>

            {/* Bullet Points for Quick Scan */}
            <div className="space-y-4 mb-8">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-cyan-500 flex-shrink-0 mt-0.5" />
                <div>
                  <h5 className="font-bold text-blue-900">Modern Tech Stack</h5>
                  <p className="text-sm text-gray-500">React, Tailwind, Node.js - we use tools that future-proof your product.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-cyan-500 flex-shrink-0 mt-0.5" />
                <div>
                  <h5 className="font-bold text-blue-900">Partner, Not Vendor</h5>
                  <p className="text-sm text-gray-500">Your success is our KPI. We align our goals with your growth.</p>
                </div>
              </div>
            </div>

            {/* CTA Button (Outline Style as per screenshot) */}
            <Link 
              to="/about" 
              className="inline-flex items-center justify-center px-8 py-3 text-base font-semibold text-blue-900 transition-all duration-200 border-2 border-blue-900 rounded-full hover:bg-blue-900 hover:text-white group"
            >
              Discover More
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
};

export default AboutSection;