import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Clock } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    requirement: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Backend API integration yahan aayegi
    console.log('Form Submitted:', formData);
    alert("Thanks! We'll get back to you shortly.");
  };

  // Service Options for Dropdown
  const serviceOptions = [
    "Web Development",
    "Web Design (UI/UX)",
    "Mobile App Development",
    "WordPress Development",
    "E-Commerce Solution",
    "Graphic Design",
    "Search Engine Optimization (SEO)",
    "Open Source Solution",
    "Other / Custom Inquiry"
  ];

  return (
    <section className="relative py-20 bg-gray-50 overflow-hidden" id="contact">
      
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-cyan-100/50 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-blue-100/50 rounded-full blur-3xl translate-x-1/2 translate-y-1/2 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">

          {/* --- LEFT SIDE: Contact Info --- */}
          <div className="flex flex-col justify-center">
            <span className="text-cyan-600 font-bold uppercase tracking-widest text-sm mb-2">
              Get in Touch
            </span>
            <h2 className="text-4xl font-extrabold text-blue-900 mb-6 leading-tight">
              Ready to Start Your <br />
              <span className="text-cyan-600">Digital Journey?</span>
            </h2>
            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              Have a project in mind or just want to say hi? We are always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
            </p>

            <div className="space-y-6">
              {/* Email */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-white shadow-md flex items-center justify-center text-cyan-600 shrink-0">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-blue-900">Email Us</h4>
                  <p className="text-gray-500">support@quentova.in</p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-4">
                
                <div>
                <p className="text-xs text-green-600 font-medium mt-1 flex items-center">
                    <Clock className="w-3 h-3 mr-1" /> Mon - Fri, 9am - 6pm
                  </p>
                </div>
              </div>

              {/* Address (Updated) */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-white shadow-md flex items-center justify-center text-cyan-600 shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-blue-900">Headquarters</h4>
                  <p className="text-gray-500 leading-relaxed">
                    H.no. 368, Sector-21a, Faridabad Nit,<br />
                    Faridabad, Haryana, India, 121001.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* --- RIGHT SIDE: The Form --- */}
          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-10 border-t-4 border-cyan-500">
            <h3 className="text-2xl font-bold text-blue-900 mb-6">Send us a Message</h3>
            
            <form onSubmit={handleSubmit} className="space-y-5">
              
              {/* Name & Phone Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Full Name</label>
                  <input 
                    type="text" 
                    name="name"
                    required
                    placeholder="John Doe"
                    className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-cyan-500 focus:bg-white focus:ring-2 focus:ring-cyan-200 transition-all outline-none"
                    onChange={handleChange}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Phone Number</label>
                  <input 
                    type="tel" 
                    name="phone"
                    placeholder="+91 90000 00000"
                    className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-cyan-500 focus:bg-white focus:ring-2 focus:ring-cyan-200 transition-all outline-none"
                    onChange={handleChange}
                  />
                </div>
              </div>

              {/* Email */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Email Address</label>
                <input 
                  type="email" 
                  name="email"
                  required
                  placeholder="john@company.com"
                  className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-cyan-500 focus:bg-white focus:ring-2 focus:ring-cyan-200 transition-all outline-none"
                  onChange={handleChange}
                />
              </div>

              {/* Requirement Dropdown */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Requirement For *</label>
                <div className="relative">
                  <select 
                    name="requirement"
                    required
                    className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-cyan-500 focus:bg-white focus:ring-2 focus:ring-cyan-200 transition-all outline-none appearance-none cursor-pointer text-gray-600"
                    onChange={handleChange}
                    defaultValue=""
                  >
                    <option value="" disabled>Select a Service</option>
                    {serviceOptions.map((service, index) => (
                      <option key={index} value={service}>{service}</option>
                    ))}
                  </select>
                  {/* Custom Arrow Icon */}
                  <div className="absolute inset-y-0 right-0 flex items-center px-4 pointer-events-none">
                    <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                  </div>
                </div>
              </div>

              {/* Message */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Project Details</label>
                <textarea 
                  name="message"
                  rows="4"
                  required
                  placeholder="Tell us a bit about your project, timeline, and goals..."
                  className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-cyan-500 focus:bg-white focus:ring-2 focus:ring-cyan-200 transition-all outline-none resize-none"
                  onChange={handleChange}
                ></textarea>
              </div>

              {/* Submit Button */}
              <button 
                type="submit" 
                className="w-full py-4 bg-blue-900 text-white rounded-lg font-bold text-lg hover:bg-blue-800 hover:shadow-lg hover:shadow-blue-900/30 transition-all duration-300 flex items-center justify-center gap-2"
              >
                <Send className="w-5 h-5" />
                Send Message
              </button>

            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;