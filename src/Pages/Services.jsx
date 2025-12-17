import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Code2, 
  Palette, 
  Smartphone, 
  Layout, 
  ShoppingBag, 
  TrendingUp, 
  PenTool, 
  Database,
  ArrowRight
} from 'lucide-react';

const Services = () => {
  
  // Service Data Array for Clean Code
  const servicesList = [
    {
      title: "Web Development",
      desc: "Scalable, high-performance websites and SaaS platforms built with React, Node.js, and modern tech stacks.",
      icon: <Code2 className="w-8 h-8" />,
      link: "/services/web-development",
      color: "text-blue-600",
      bg: "bg-blue-100"
    },
    {
      title: "UI/UX Design",
      desc: "User-centric interfaces that convert. We design wireframes, prototypes, and visual systems that users love.",
      icon: <Palette className="w-8 h-8" />,
      link: "/services/web-design",
      color: "text-purple-600",
      bg: "bg-purple-100"
    },
    {
      title: "Mobile App Dev",
      desc: "Native and Cross-platform apps (Flutter/React Native) to put your startup in your customer's pocket.",
      icon: <Smartphone className="w-8 h-8" />,
      link: "/services/mobile-app",
      color: "text-cyan-600",
      bg: "bg-cyan-100"
    },
    {
      title: "WordPress Solutions",
      desc: "Custom themes, headless CMS setups, and plugin development. You own the platform, we build the engine.",
      icon: <Layout className="w-8 h-8" />,
      link: "/services/wordpress",
      color: "text-orange-600",
      bg: "bg-orange-100"
    },
    {
      title: "E-Commerce",
      desc: "Shopify, WooCommerce, or custom MERN stacks. We build digital stores that are designed to sell.",
      icon: <ShoppingBag className="w-8 h-8" />,
      link: "/services/ecommerce",
      color: "text-green-600",
      bg: "bg-green-100"
    },
    {
      title: "SEO & Growth",
      desc: "Data-driven strategies to rank #1. Technical SEO, content strategy, and organic growth hacking.",
      icon: <TrendingUp className="w-8 h-8" />,
      link: "/services/seo",
      color: "text-red-500",
      bg: "bg-red-100"
    },
    {
      title: "Graphic Design",
      desc: "Branding, pitch decks, and social media creatives that give your startup a premium identity.",
      icon: <PenTool className="w-8 h-8" />,
      link: "/services/graphic-design",
      color: "text-pink-600",
      bg: "bg-pink-100"
    },
    {
      title: "Open Source",
      desc: "Implementation of Odoo, Moodle, or Magento. Enterprise power without the licensing fees.",
      icon: <Database className="w-8 h-8" />,
      link: "/services/open-source",
      color: "text-yellow-600",
      bg: "bg-yellow-100"
    }
  ];

  return (
    <div className="bg-white font-sans">
      
      {/* --- HERO SECTION --- */}
      <div className="relative bg-blue-950 py-24 text-center text-white overflow-hidden">
        {/* Background Decor */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2"></div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-4">
          <span className="text-cyan-400 font-bold tracking-widest uppercase text-sm border border-cyan-500/30 px-3 py-1 rounded-full">
            Our Expertise
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold mt-6 mb-6 leading-tight">
            Holistic Digital Solutions for <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">
              The Modern Startup
            </span>
          </h1>
          <p className="text-blue-100 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            We don't just write code; we build businesses. From your first MVP to enterprise-scale systems, Quentova is your technical co-founder.
          </p>
        </div>
      </div>

      {/* --- SERVICES GRID --- */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          
          {servicesList.map((service, index) => (
            <Link 
              key={index} 
              to={service.link}
              className="group bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col h-full"
            >
              <div className={`w-14 h-14 ${service.bg} ${service.color} rounded-xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110`}>
                {service.icon}
              </div>
              
              <h3 className="text-xl font-bold text-blue-900 mb-3 group-hover:text-cyan-600 transition-colors">
                {service.title}
              </h3>
              
              <p className="text-gray-500 text-sm leading-relaxed mb-6 flex-grow">
                {service.desc}
              </p>
              
              <div className="flex items-center text-sm font-bold text-blue-900 group-hover:text-cyan-600 transition-colors">
                Learn More <ArrowRight className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          ))}

        </div>
      </section>

      {/* --- CONSULTATION CTA --- */}
      <section className="py-20 bg-gray-50 border-t border-gray-200">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-blue-900 mb-6">
            Not sure what you need?
          </h2>
          <p className="text-gray-600 text-lg mb-8">
            Every startup is unique. Let's hop on a quick call to discuss your idea, and we'll tell you exactly which technology stack fits your budget and goals.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/contact" 
              className="px-8 py-4 bg-blue-900 text-white font-bold rounded-lg shadow-lg hover:bg-blue-800 transition-all hover:-translate-y-1"
            >
              Book Free Consultation
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Services;