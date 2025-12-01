import React from 'react';
import { Pill, ShieldCheck, Clock } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: <Pill className="w-12 h-12" />,
      title: "Prescription Medications",
      description: "Wide range of prescription medicines with expert consultation and guidance from certified pharmacists."
    },
    {
      icon: <ShieldCheck className="w-12 h-12" />,
      title: "Quality Assurance",
      description: "All medications are sourced from certified manufacturers ensuring highest quality and safety standards."
    },
    {
      icon: <Clock className="w-12 h-12" />,
      title: "24/7 Availability",
      description: "Round-the-clock service to meet your urgent healthcare needs anytime, day or night."
    }
  ];

  return (
    <section className="py-24 bg-slate-900">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16" data-aos="fade-up">
          <h2 className="text-5xl font-bold text-white mb-4">Our Services</h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Comprehensive pharmaceutical services designed to meet all your healthcare needs
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index}
              className="bg-gradient-to-br from-slate-800 to-slate-900 p-8 rounded-2xl border border-slate-700 hover:border-blue-500 transition-all duration-300 hover:transform hover:-translate-y-2"
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              <div className="text-blue-400 mb-6">{service.icon}</div>
              <h3 className="text-2xl font-bold text-white mb-4">{service.title}</h3>
              <p className="text-gray-400 leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;