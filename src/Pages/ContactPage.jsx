import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';

const ContactPage = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        requirement: '',
        message: ''
    });

    const [formStatus, setFormStatus] = useState('idle'); // idle | submitting | success

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setFormStatus('submitting');

        // Simulate Network Request (2 seconds delay)
        setTimeout(() => {
            console.log('Form Data Sent:', formData);
            setFormStatus('success');
            // Reset form if needed, but keeping it cleared in success state is better
        }, 2000);
    };

    // List of Services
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
        <div className="bg-white font-sans">

            {/* --- PAGE HEADER --- */}
            <div className="bg-blue-950 py-16 text-center text-white relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full bg-blue-900/50"></div>
                {/* Background Decor */}
                <div className="absolute -top-20 -right-20 w-80 h-80 bg-cyan-500/20 rounded-full blur-3xl pointer-events-none"></div>

                <div className="relative z-10 max-w-7xl mx-auto px-4">
                    <h1 className="text-4xl font-extrabold mb-2">Contact Us</h1>
                    <p className="text-blue-200 text-lg">We’d love to hear from you. Let’s create something amazing.</p>
                </div>
            </div>

            {/* --- MAIN CONTENT SECTION --- */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">

                    {/* --- LEFT SIDE: Contact Info --- */}
                    <div className="flex flex-col justify-center">
                        <span className="text-cyan-600 font-bold uppercase tracking-widest text-sm mb-2">
                            Get in Touch
                        </span>
                        <h2 className="text-3xl md:text-4xl font-extrabold text-blue-900 mb-6 leading-tight">
                            Let's Discuss Your <br />
                            <span className="text-cyan-600">Next Big Project</span>
                        </h2>
                        <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                            Whether you have a startup idea, need a technical partner, or just want to upgrade your current system - we are here to help.
                        </p>

                        <div className="space-y-8">
                            {/* Address */}
                            <div className="flex items-start gap-4 group">
                                <div className="w-12 h-12 rounded-lg bg-blue-50 group-hover:bg-cyan-500 transition-colors flex items-center justify-center text-blue-900 group-hover:text-white shrink-0">
                                    <MapPin className="w-6 h-6" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-blue-900 text-lg">Visit Us</h4>
                                    <p className="text-gray-500 leading-relaxed">
                                        H.no. 368, Sector-21a, Faridabad Nit,<br />
                                        Faridabad, Haryana, India, 121001.
                                    </p>
                                </div>
                            </div>

                            {/* Email */}
                            <div className="flex items-start gap-4 group">
                                <div className="w-12 h-12 rounded-lg bg-blue-50 group-hover:bg-cyan-500 transition-colors flex items-center justify-center text-blue-900 group-hover:text-white shrink-0">
                                    <Mail className="w-6 h-6" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-blue-900 text-lg">Email Us</h4>
                                    <p className="text-gray-500">support@quentova.in</p>
                                    <p className="text-sm text-gray-400 mt-1">We usually reply within 24 hours.</p>
                                </div>
                            </div>


                        </div>
                    </div>

                    {/* --- RIGHT SIDE: The Form --- */}
                    <div className="bg-white rounded-2xl shadow-xl p-8 md:p-10 border border-gray-100 relative overflow-hidden">

                        {/* SUCCESS MESSAGE OVERLAY (Replaces Form when sent) */}
                        {formStatus === 'success' ? (
                            <div className="absolute inset-0 bg-white z-20 flex flex-col items-center justify-center text-center p-8 animate-in fade-in zoom-in duration-300">
                                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
                                    <CheckCircle className="w-10 h-10 text-green-600" />
                                </div>
                                <h3 className="text-2xl font-bold text-blue-900 mb-2">Message Sent!</h3>
                                <p className="text-gray-500 mb-8 max-w-xs mx-auto">
                                    Thanks for reaching out, <strong>{formData.name}</strong>. Our team will get back to you shortly at {formData.email}.
                                </p>
                                <button
                                    onClick={() => {
                                        setFormStatus('idle');
                                        setFormData({ name: '', email: '', phone: '', requirement: '', message: '' });
                                    }}
                                    className="px-6 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold rounded-lg transition-colors"
                                >
                                    Send Another Message
                                </button>
                            </div>
                        ) : (
                            // ACTUAL FORM
                            <form onSubmit={handleSubmit} className="space-y-5 relative z-10">
                                <h3 className="text-2xl font-bold text-blue-900 mb-6">Drop Us a Line</h3>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-gray-700">Full Name</label>
                                        <input
                                            type="text"
                                            name="name"
                                            required
                                            value={formData.name}
                                            onChange={handleChange}
                                            placeholder="John Doe"
                                            className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-cyan-500 focus:bg-white focus:ring-2 focus:ring-cyan-200 transition-all outline-none"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-gray-700">Phone Number</label>
                                        <input
                                            type="tel"
                                            name="phone"
                                            value={formData.phone}
                                            onChange={handleChange}
                                            placeholder="+91 90000 00000"
                                            className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-cyan-500 focus:bg-white focus:ring-2 focus:ring-cyan-200 transition-all outline-none"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-700">Email Address</label>
                                    <input
                                        type="email"
                                        name="email"
                                        required
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="john@company.com"
                                        className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-cyan-500 focus:bg-white focus:ring-2 focus:ring-cyan-200 transition-all outline-none"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-700">Requirement For *</label>
                                    <div className="relative">
                                        <select
                                            name="requirement"
                                            required
                                            value={formData.requirement}
                                            onChange={handleChange}
                                            className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-cyan-500 focus:bg-white focus:ring-2 focus:ring-cyan-200 transition-all outline-none appearance-none cursor-pointer text-gray-600"
                                        >
                                            <option value="" disabled>Select a Service</option>
                                            {serviceOptions.map((service, index) => (
                                                <option key={index} value={service}>{service}</option>
                                            ))}
                                        </select>
                                        <div className="absolute inset-y-0 right-0 flex items-center px-4 pointer-events-none">
                                            <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-700">Project Details</label>
                                    <textarea
                                        name="message"
                                        rows="4"
                                        required
                                        value={formData.message}
                                        onChange={handleChange}
                                        placeholder="Tell us about your project..."
                                        className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-cyan-500 focus:bg-white focus:ring-2 focus:ring-cyan-200 transition-all outline-none resize-none"
                                    ></textarea>
                                </div>

                                <button
                                    type="submit"
                                    disabled={formStatus === 'submitting'}
                                    className="w-full py-4 bg-blue-900 text-white rounded-lg font-bold text-lg hover:bg-blue-800 hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                                >
                                    {formStatus === 'submitting' ? (
                                        <>
                                            <Loader2 className="w-5 h-5 animate-spin" />
                                            Sending...
                                        </>
                                    ) : (
                                        <>
                                            <Send className="w-5 h-5" />
                                            Send Message
                                        </>
                                    )}
                                </button>
                            </form>
                        )}
                    </div>

                </div>
            </div>
        </div>
    );
};

export default ContactPage;