import React from 'react';
import { 
  Code2, 
  Palette, 
  Smartphone, 
  LayoutTemplate, 
  Search, 
  ShoppingCart, 
  Layers, 
  PenTool,
  ArrowRight 
} from 'lucide-react';
import { Link } from 'react-router-dom';

const Services = () => {
  // Services Data (Filtered based on your request)
  const services = [
    {
      id: 1,
      title: "Web Development",
      description: "We build high-performance, scalable web applications using React, Node, and modern tech stacks tailored for growth.",
      icon: <Code2 className="w-8 h-8" />,
      path: "/services/web-development"
    },
    {
      id: 2,
      title: "UI/UX & Web Design",
      description: "Crafting user-centric designs that convert. We focus on intuitive interfaces and seamless user experiences.",
      icon: <Palette className="w-8 h-8" />,
      path: "/services/web-design"
    },
    {
      id: 3,
      title: "Mobile App Development",
      description: "Native and Cross-platform solutions (Flutter/React Native) to get your startup on every pocket screen.",
      icon: <Smartphone className="w-8 h-8" />,
      path: "/services/mobile-app"
    },
    {
      id: 4,
      title: "E-Commerce Solutions",
      description: "Robust online stores with secure payment gateways and inventory management to scale your sales.",
      icon: <ShoppingCart className="w-8 h-8" />,
      path: "/services/ecommerce"
    },
    {
      id: 5,
      title: "WordPress Development",
      description: "Custom themes and plugins for businesses that need a flexible, easy-to-manage content management system.",
      icon: <LayoutTemplate className="w-8 h-8" />,
      path: "/services/wordpress"
    },
    {
      id: 6,
      title: "Graphic Design & Branding",
      description: "From logos to pitch decks, we create visual identities that make your brand memorable.",
      icon: <PenTool className="w-8 h-8" />,
      path: "/services/graphic-design"
    },
    {
      id: 7,
      title: "SEO & Growth",
      description: "Technical SEO and optimization strategies to ensure your startup ranks high and gets organic traffic.",
      icon: <Search className="w-8 h-8" />,
      path: "/services/seo"
    },
    {
      id: 8,
      title: "Open Source Solutions",
      description: "Leveraging powerful open-source technologies to reduce costs and increase flexibility for your infrastructure.",
      icon: <Layers className="w-8 h-8" />,
      path: "/services/open-source"
    },
  ];

  return (
    <section className="py-20 bg-white" id="services">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* --- Header Section --- */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-cyan-600 font-bold uppercase tracking-wider text-sm">
            Our Expertise
          </span>
          <h2 className="mt-3 text-3xl md:text-4xl font-extrabold text-blue-900 leading-tight">
            Comprehensive Solutions for <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-500 to-blue-600">
              Modern Businesses
            </span>
          </h2>
          <p className="mt-4 text-gray-600 text-lg">
            We don't just write code; we build digital assets that drive revenue. Choose a service that fits your stage of growth.
          </p>
        </div>

        {/* --- Grid Section --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service) => (
            <Link 
              to={service.path} 
              key={service.id}
              className="group relative bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col h-full"
            >
              {/* Hover Gradient Border Effect */}
              <div className="absolute inset-0 border-2 border-transparent group-hover:border-cyan-100 rounded-2xl pointer-events-none transition-colors duration-300"></div>

              {/* Icon */}
              <div className="w-14 h-14 rounded-xl bg-cyan-50 text-cyan-600 flex items-center justify-center mb-6 group-hover:bg-blue-900 group-hover:text-white transition-colors duration-300">
                {service.icon}
              </div>

              {/* Text Content */}
              <h3 className="text-xl font-bold text-blue-900 mb-3 group-hover:text-cyan-600 transition-colors">
                {service.title}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-6 flex-grow">
                {service.description}
              </p>

              {/* Learn More Link */}
              <div className="flex items-center text-sm font-semibold text-blue-900 group-hover:text-cyan-600 transition-colors mt-auto">
                Learn More 
                <ArrowRight className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>

        {/* --- Bottom CTA --- */}
        <div className="mt-16 text-center">
          <p className="text-gray-600 mb-4">
            Looking for something specific? We love custom challenges.
          </p>
          <Link 
            to="/contact" 
            className="inline-flex items-center justify-center px-8 py-3 text-base font-medium text-white bg-blue-900 rounded-lg hover:bg-blue-800 transition-all shadow-lg hover:shadow-blue-900/30"
          >
            Discuss Your Custom Project
          </Link>
        </div>

      </div>
    </section>
  );
};

export default Services;