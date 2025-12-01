import React from 'react';

const About = () => {
  return (
    <section className="py-24 bg-gradient-to-br from-slate-900 via-purple-900/20 to-slate-900">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div data-aos="fade-right">
            <h2 className="text-5xl font-bold text-white mb-6">About MediCare</h2>
            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              With over 20 years of experience, MediCare Pharmacy has been serving our community with dedication and compassion. We believe in providing not just medications, but complete healthcare solutions.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed mb-8">
              Our team of certified pharmacists and healthcare professionals are committed to ensuring you receive the best care and guidance for all your health needs.
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">✓</div>
                <span className="text-gray-300">Licensed & Certified Pharmacists</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">✓</div>
                <span className="text-gray-300">Quality Assured Medications</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">✓</div>
                <span className="text-gray-300">Customer-Centric Approach</span>
              </div>
            </div>
          </div>
          <div className="relative" data-aos="fade-left">
            <div className="bg-gradient-to-br from-blue-500 to-purple-500 rounded-2xl p-1">
              <div className="bg-slate-800 rounded-2xl p-12">
                <div className="grid grid-cols-2 gap-8">
                  <div className="text-center">
                    <div className="text-5xl font-bold text-blue-400 mb-2">20+</div>
                    <div className="text-gray-400">Years Experience</div>
                  </div>
                  <div className="text-center">
                    <div className="text-5xl font-bold text-blue-400 mb-2">50K+</div>
                    <div className="text-gray-400">Happy Customers</div>
                  </div>
                  <div className="text-center">
                    <div className="text-5xl font-bold text-blue-400 mb-2">24/7</div>
                    <div className="text-gray-400">Available</div>
                  </div>
                  <div className="text-center">
                    <div className="text-5xl font-bold text-blue-400 mb-2">100%</div>
                    <div className="text-gray-400">Quality</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;