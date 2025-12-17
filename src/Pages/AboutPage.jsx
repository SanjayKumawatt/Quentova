import React from 'react';
import { Target, Rocket, Shield, Zap, Users, Lightbulb, Heart, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';

const AboutPage = () => {
    return (
        <div className="bg-white font-sans">

            {/* --- HERO BANNER --- */}
            <div className="relative w-full h-[300px] md:h-[400px] bg-blue-950 flex items-center justify-center overflow-hidden">
                {/* Abstract Background Elements */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/20 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2"></div>
                <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-600/20 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2"></div>

                <div className="relative z-10 text-center px-4">
                    <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-4">
                        About <span className="text-cyan-400">QUENTOVA</span>
                    </h1>
                    <p className="text-blue-200 text-lg max-w-2xl mx-auto">
                        Building the digital future, one line of code at a time.
                    </p>
                    {/* Breadcrumb style path */}
                    <div className="mt-6 flex justify-center items-center space-x-2 text-sm text-gray-400">
                        <Link to="/" className="hover:text-white transition-colors">Home</Link>
                        <span>/</span>
                        <span className="text-cyan-400">About Us</span>
                    </div>
                </div>
            </div>

            {/* --- WHO WE ARE (Replaces the "About Infigo" section) --- */}
            <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col lg:flex-row items-center gap-16">

                    {/* Left: Modern Image Collage (Startup Vibe) */}
                    <div className="w-full lg:w-1/2 grid grid-cols-2 gap-4">
                        <img
                            src="https://images.unsplash.com/photo-1531482615713-2afd69097998?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
                            alt="Team Planning"
                            className="rounded-2xl shadow-lg w-full h-48 object-cover transform translate-y-8"
                        />
                        <img
                            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
                            alt="Collaboration"
                            className="rounded-2xl shadow-lg w-full h-48 object-cover"
                        />
                        <img
                            src="https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
                            alt="Strategy"
                            className="rounded-2xl shadow-lg w-full h-48 object-cover transform translate-y-8"
                        />
                        <img
                            src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
                            alt="Office Culture"
                            className="rounded-2xl shadow-lg w-full h-48 object-cover"
                        />
                    </div>

                    {/* Right: The Content */}
                    <div className="w-full lg:w-1/2">
                        <h4 className="text-cyan-600 font-bold uppercase tracking-widest text-sm mb-2">
                            Who We Are
                        </h4>
                        <h2 className="text-3xl md:text-4xl font-extrabold text-blue-900 mb-6 leading-tight">
                            More Than Just a <br />
                            <span className="text-cyan-600">Tech Company</span>
                        </h2>

                        <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                            Quentova Private Limited is an emerging IT services company delivering web, cloud, and digital technology solutions. We work with startups and small businesses to build scalable and efficient digital systems.
                        </p>
                        <p className="text-gray-600 mb-6 leading-relaxed">
                            At Quentova Private Limited, we deliver practical IT solutions designed for agility and growth. As a technology startup, we specialize in web development, cloud-based systems, and digital transformation services that support businesses in their early and growth stages.
                        </p>

                    </div>

                </div>
            </section>

            {/* --- VISION & MISSION (Matches the bottom blue section of screenshot) --- */}
            <section className="py-20 bg-gradient-to-br from-cyan-50 to-blue-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

                        {/* Vision Card */}
                        <div className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300 border-t-4 border-cyan-500 group">
                            <div className="w-14 h-14 bg-cyan-100 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                <Lightbulb className="w-7 h-7 text-cyan-600" />
                            </div>
                            <h3 className="text-2xl font-bold text-blue-900 mb-4">Our Vision</h3>
                            <p className="text-gray-600 leading-relaxed">
                                To be the catalyst for the next generation of startups, providing them with the technological foundation they need to disrupt industries and change the world.
                            </p>
                        </div>

                        {/* Mission Card */}
                        <div className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300 border-t-4 border-blue-900 group">
                            <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                <Target className="w-7 h-7 text-blue-900" />
                            </div>
                            <h3 className="text-2xl font-bold text-blue-900 mb-4">Our Mission</h3>
                            <p className="text-gray-600 leading-relaxed">
                                To deliver scalable, efficient, and user-centric digital solutions. We aim to simplify the complex, ensuring our partners can focus on growth while we handle the code.
                            </p>
                        </div>

                    </div>
                </div>
            </section>

            {/* --- CORE VALUES (Replaces the Circle Chart in Screenshot) --- */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <span className="text-cyan-600 font-bold uppercase tracking-widest text-sm">
                        What Drives Us
                    </span>
                    <h2 className="mt-3 text-3xl md:text-4xl font-extrabold text-blue-900 mb-16">
                        Our Core Values
                    </h2>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {/* Value 1 */}
                        <div className="p-6 rounded-xl bg-gray-50 hover:bg-white hover:shadow-xl transition-all duration-300 group cursor-pointer border border-transparent hover:border-cyan-100">
                            <Shield className="w-10 h-10 text-cyan-500 mx-auto mb-4 group-hover:scale-110 transition-transform" />
                            <h4 className="text-xl font-bold text-blue-900 mb-2">Integrity</h4>
                            <p className="text-sm text-gray-500">We believe in transparent communication. No hidden fees, no tech jargon.</p>
                        </div>

                        {/* Value 2 */}
                        <div className="p-6 rounded-xl bg-gray-50 hover:bg-white hover:shadow-xl transition-all duration-300 group cursor-pointer border border-transparent hover:border-cyan-100">
                            <Zap className="w-10 h-10 text-orange-500 mx-auto mb-4 group-hover:scale-110 transition-transform" />
                            <h4 className="text-xl font-bold text-blue-900 mb-2">Innovation</h4>
                            <p className="text-sm text-gray-500">We don't just follow trends; we use the latest tech to give you an edge.</p>
                        </div>

                        {/* Value 3 */}
                        <div className="p-6 rounded-xl bg-gray-50 hover:bg-white hover:shadow-xl transition-all duration-300 group cursor-pointer border border-transparent hover:border-cyan-100">
                            <Users className="w-10 h-10 text-blue-600 mx-auto mb-4 group-hover:scale-110 transition-transform" />
                            <h4 className="text-xl font-bold text-blue-900 mb-2">Collaboration</h4>
                            <p className="text-sm text-gray-500">Your success is our success. We work with you, not just 
                                for you.</p>
                        </div>

                        {/* Value 4 */}
                        <div className="p-6 rounded-xl bg-gray-50 hover:bg-white hover:shadow-xl transition-all duration-300 group cursor-pointer border border-transparent hover:border-cyan-100">
                            <Globe className="w-10 h-10 text-purple-500 mx-auto mb-4 group-hover:scale-110 transition-transform" />
                            <h4 className="text-xl font-bold text-blue-900 mb-2">Scalability</h4>
                            <p className="text-sm text-gray-500">We build systems that are ready to grow as fast as your startup does.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* --- CTA BOTTOM --- */}
            <section className="py-16 bg-blue-900 text-white text-center">
                <div className="max-w-4xl mx-auto px-4">
                    <h2 className="text-3xl font-bold mb-6">Ready to work with a team that cares?</h2>
                    <Link
                        to="/contact"
                        className="inline-block px-8 py-4 bg-cyan-500 hover:bg-cyan-600 text-white font-bold rounded-full shadow-lg transition-transform hover:-translate-y-1"
                    >
                        Start Your Project
                    </Link>
                </div>
            </section>

        </div>
    );
};

export default AboutPage;