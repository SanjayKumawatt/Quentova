import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Mail, ArrowRight } from 'lucide-react';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-blue-950 text-white pt-16 pb-8 border-t border-blue-900 font-sans">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-15 mb-12">

                    {/* --- Column 1: Brand & Description --- */}
                    <div className="lg:col-span-1">
                        <Link to="/" className="flex flex-col leading-none mb-6">
                            <span className="text-2xl md:text-3xl font-bold tracking-tight text-white">
                                QUENTOVA
                            </span>
                            <span className="text-[10px] font-bold text-cyan-400 uppercase tracking-[0.2em] ml-0.5">
                                Private Limited
                            </span>
                        </Link>

                        {/* Requested Description */}
                        <p className="text-gray-400 text-sm leading-relaxed text-justify">
                            Quentova Private Limited is an emerging IT services company delivering web, cloud, and digital technology solutions. We work with startups and small businesses to build scalable and efficient digital systems.
                        </p>
                    </div>

                    {/* --- Column 2: Quick Links --- */}
                    <div>
                        <h4 className="text-lg font-bold mb-6 text-cyan-400">Company</h4>
                        <ul className="space-y-4">
                            <li>
                                <Link to="/about" className="text-gray-400 hover:text-cyan-400 transition-colors flex items-center gap-2 group">
                                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                                    About Us
                                </Link>
                            </li>
                            <li>
                                <Link to="/services" className="text-gray-400 hover:text-cyan-400 transition-colors flex items-center gap-2 group">
                                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                                    Our Services
                                </Link>
                            </li>
                            {/* <li>
                                <Link to="/themes" className="text-gray-400 hover:text-cyan-400 transition-colors flex items-center gap-2 group">
                                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                                    Premium Themes
                                </Link>
                            </li> */}
                            <li>
                                <Link to="/contact" className="text-gray-400 hover:text-cyan-400 transition-colors flex items-center gap-2 group">
                                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                                    Contact Us
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* --- Column 3: Contact Info (No Phone) --- */}
                    <div>
                        <h4 className="text-lg font-bold mb-6 text-cyan-400">Get in Touch</h4>
                        <ul className="space-y-6">
                            <li className="flex items-start gap-3">
                                <MapPin className="w-5 h-5 text-cyan-500 shrink-0 mt-1" />
                                <span className="text-gray-400 text-sm leading-relaxed">
                                    H.no. 368, Sector-21a, Faridabad Nit,<br />
                                    Faridabad, Haryana, India, 121001.
                                </span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail className="w-5 h-5 text-cyan-500 shrink-0" />
                                <a href="mailto:support@quentova.in" className="text-gray-400 hover:text-white transition-colors text-sm">
                                    support@quentova.in
                                </a>
                            </li>
                        </ul>
                    </div>



                </div>

                {/* --- Bottom Bar --- */}
                <div className="pt-8 border-t border-blue-900 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-gray-500 text-sm text-center md:text-left">
                        © {currentYear} <span className="text-white font-semibold">Quentova Private Limited</span>. All rights reserved.
                    </p>

                </div>

            </div>
        </footer>
    );
};

export default Footer;