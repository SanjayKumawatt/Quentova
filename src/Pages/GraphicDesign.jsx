import React from 'react';
import { Link } from 'react-router-dom';
import { 
  PenTool, 
  Image, 
  Megaphone, 
  Presentation, 
  Layers, 
  Printer, 
  ArrowRight, 
  CheckCircle2 
} from 'lucide-react';

const GraphicDesign = () => {
  return (
    <div className="bg-white font-sans">
      
      {/* --- HERO SECTION (Vibrant & Artistic) --- */}
      <div className="relative bg-white py-24 overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob"></div>
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-32 left-1/3 w-96 h-96 bg-orange-200 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-4000"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block py-1 px-3 rounded-full bg-pink-50 text-pink-600 text-xs font-bold tracking-widest uppercase mb-6 border border-pink-100">
            Visual Storytelling
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 leading-tight mb-6">
            We Design Brands That <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500">
              Demand Attention
            </span>
          </h1>
          <p className="text-gray-600 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            In a digital world cluttered with noise, good design is your volume knob. We create memorable visual identities, pitch decks, and creatives that make your startup impossible to ignore.
          </p>
        </div>
      </div>

      {/* --- IMPACT SECTION (Why Design Matters for Startups) --- */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center gap-16">
          
          {/* Visual Representation (CSS Art) */}
          <div className="w-full md:w-1/2 relative">
            <div className="relative h-[400px] w-full bg-gray-50 rounded-2xl overflow-hidden border border-gray-100 flex items-center justify-center">
              {/* Abstract Layered Cards */}
              <div className="absolute w-48 h-64 bg-white shadow-xl rounded-xl transform -rotate-12 border border-gray-100 flex flex-col p-4 z-10">
                 <div className="w-10 h-10 rounded-full bg-purple-100 mb-4"></div>
                 <div className="w-full h-2 bg-gray-100 rounded mb-2"></div>
                 <div className="w-2/3 h-2 bg-gray-100 rounded"></div>
              </div>
              <div className="absolute w-48 h-64 bg-gray-900 shadow-2xl rounded-xl transform rotate-6 flex flex-col p-4 z-20">
                 <div className="w-full h-32 bg-gradient-to-br from-pink-500 to-purple-600 rounded-lg mb-4 opacity-80"></div>
                 <div className="w-full h-2 bg-gray-700 rounded mb-2"></div>
                 <div className="w-1/2 h-2 bg-gray-700 rounded"></div>
              </div>
            </div>
            {/* Floating Badge */}
            <div className="absolute -bottom-6 -right-6 bg-white p-4 rounded-xl shadow-lg border-l-4 border-pink-500">
              <p className="text-xs text-gray-500 font-bold uppercase">Visual Impact</p>
              <p className="text-gray-900 font-bold text-lg">100% Original</p>
            </div>
          </div>

          {/* Text Content */}
          <div className="w-full md:w-1/2">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              First Impressions Are Everything
            </h2>
            <p className="text-gray-600 text-lg mb-6">
              Your logo and branding are often the first things an investor or customer sees. A mediocre design signals a mediocre business.
            </p>
            <p className="text-gray-600 mb-8">
              At Quentova, we don't just "make things pretty." We use design psychology to communicate your startup's value proposition instantly. From the color palette to the typography, every pixel has a purpose.
            </p>
            
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-pink-500 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-gray-900">Consistent Branding</h4>
                  <p className="text-sm text-gray-500">Look professional across all platforms (Web, Social, Print).</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-purple-500 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-gray-900">Conversion Focused</h4>
                  <p className="text-sm text-gray-500">Designs that guide users towards the "Buy" button.</p>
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
            <h2 className="text-3xl font-bold text-gray-900">What We Design</h2>
            <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
              From digital screens to physical prints, we cover all your creative needs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            
            {/* Card 1: Brand Identity */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all group">
              <div className="w-14 h-14 bg-pink-50 text-pink-500 rounded-xl flex items-center justify-center mb-6 group-hover:bg-pink-500 group-hover:text-white transition-colors">
                <PenTool className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Logo & Brand Identity</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                We craft unique logos, color palettes, and brand guidelines that define who you are. No generic clip-art, only custom vector art.
              </p>
            </div>

            {/* Card 2: Social Media */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all group">
              <div className="w-14 h-14 bg-purple-50 text-purple-500 rounded-xl flex items-center justify-center mb-6 group-hover:bg-purple-500 group-hover:text-white transition-colors">
                <Image className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Social Media Creatives</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                Engaging posts, stories, and banners for Instagram, LinkedIn, and Twitter. We design content that stops the scroll.
              </p>
            </div>

            {/* Card 3: Pitch Decks (Startup Specific) */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all group">
              <div className="w-14 h-14 bg-orange-50 text-orange-500 rounded-xl flex items-center justify-center mb-6 group-hover:bg-orange-500 group-hover:text-white transition-colors">
                <Presentation className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Investor Pitch Decks</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                Raising funds? We turn your business data into visually stunning slides that keep investors glued to the screen.
              </p>
            </div>

            {/* Card 4: Marketing Materials */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all group">
              <div className="w-14 h-14 bg-blue-50 text-blue-500 rounded-xl flex items-center justify-center mb-6 group-hover:bg-blue-500 group-hover:text-white transition-colors">
                <Megaphone className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Marketing Collateral</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                Brochures, flyers, email newsletters, and ad banners. Everything you need to market your product effectively.
              </p>
            </div>

            {/* Card 5: Print Design */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all group">
              <div className="w-14 h-14 bg-green-50 text-green-500 rounded-xl flex items-center justify-center mb-6 group-hover:bg-green-500 group-hover:text-white transition-colors">
                <Printer className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Packaging & Print</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                Business cards, letterheads, and product packaging design that feels premium in your customer's hands.
              </p>
            </div>

            {/* Card 6: Infographics */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all group">
              <div className="w-14 h-14 bg-yellow-50 text-yellow-500 rounded-xl flex items-center justify-center mb-6 group-hover:bg-yellow-500 group-hover:text-white transition-colors">
                <Layers className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Infographics</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                Simplifying complex data into easy-to-understand visuals. Perfect for blogs, reports, and social shares.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* --- CTA BOTTOM --- */}
      <section className="py-20 bg-gray-900 text-white relative overflow-hidden">
        {/* Abstract shapes in background */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-pink-500/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500/20 rounded-full blur-3xl"></div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to give your brand a makeover?
          </h2>
          <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
            Design is the silent ambassador of your brand. Let's make sure it's saying the right things.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/contact" 
              className="px-8 py-4 bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white font-bold rounded-lg shadow-lg transition-all hover:-translate-y-1"
            >
              Start a Design Project
            </Link>
            <Link 
              to="/services/web-design" 
              className="px-8 py-4 bg-transparent border border-gray-600 text-gray-300 font-bold rounded-lg hover:bg-gray-800 transition-all flex items-center justify-center"
            >
              Explore UI/UX <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};

export default GraphicDesign;