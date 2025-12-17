import React from 'react';
import { ClipboardList, MonitorSmartphone, Beaker, Rocket, Headset } from 'lucide-react';

const Process = () => {
  const steps = [
    {
      id: 1,
      title: "Plan",
      description: "We analyze your requirements and roadmap the perfect strategy.",
      icon: <ClipboardList className="w-10 h-10" />,
      color: "text-orange-500",
      bg: "bg-orange-50",
      borderColor: "group-hover:border-orange-200"
    },
    {
      id: 2,
      title: "Design & Develop",
      description: "Our team crafts UI/UX and builds robust code architecture.",
      icon: <MonitorSmartphone className="w-10 h-10" />,
      color: "text-blue-500",
      bg: "bg-blue-50",
      borderColor: "group-hover:border-blue-200"
    },
    {
      id: 3,
      title: "Testing",
      description: "Rigorous QA testing to ensure a bug-free experience.",
      icon: <Beaker className="w-10 h-10" />,
      color: "text-purple-500",
      bg: "bg-purple-50",
      borderColor: "group-hover:border-purple-200"
    },
    {
      id: 4,
      title: "Launch",
      description: "Deploying your product to the world with zero downtime.",
      icon: <Rocket className="w-10 h-10" />,
      color: "text-red-500",
      bg: "bg-red-50",
      borderColor: "group-hover:border-red-200"
    },
    {
      id: 5,
      title: "Support",
      description: "24/7 maintenance and updates to keep you growing.",
      icon: <Headset className="w-10 h-10" />,
      color: "text-cyan-600",
      bg: "bg-cyan-50",
      borderColor: "group-hover:border-cyan-200"
    }
  ];

  return (
    <section className="py-20 bg-gray-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-blue-900 mb-4">
            How We Work
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            From concept to launch, we follow an agile methodology to ensure your startup gets the best product in the shortest time.
          </p>
        </div>

        {/* Process Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {steps.map((step, index) => (
            <div 
              key={step.id} 
              className={`group relative bg-white rounded-xl p-6 text-center shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 ${step.borderColor} hover:-translate-y-2`}
            >
              
              {/* Connector Line (Hidden on mobile/last item) */}
              {index !== steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-[2px] bg-gray-200 z-0 transform -translate-y-1/2"></div>
              )}

              {/* Icon Container */}
              <div className={`w-20 h-20 mx-auto rounded-full flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110 ${step.bg} ${step.color}`}>
                {step.icon}
              </div>

              {/* Content */}
              <h3 className="text-lg font-bold text-gray-800 mb-2 group-hover:text-blue-900 transition-colors">
                {step.title}
              </h3>
              
              {/* Description (Extra touch for startups) */}
              <p className="text-xs text-gray-500 leading-relaxed">
                {step.description}
              </p>

              {/* Step Number (Watermark style) */}
              <div className="absolute top-2 right-4 text-4xl font-black text-gray-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 select-none">
                0{step.id}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Process;