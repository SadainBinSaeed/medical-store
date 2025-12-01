import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';

const Contact = () => {
  return (
    <section className="py-24 bg-slate-900">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16" data-aos="fade-up">
          <h2 className="text-5xl font-bold text-white mb-4">Get In Touch</h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Have questions? We're here to help you with all your healthcare needs
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <div data-aos="fade-right">
            <div className="space-y-6">
              <div className="flex items-start gap-4 bg-slate-800/50 p-6 rounded-xl border border-slate-700">
                <Phone className="w-6 h-6 text-blue-400 mt-1" />
                <div>
                  <h3 className="text-white font-semibold mb-2">Phone</h3>
                  <p className="text-gray-400">+1 (555) 123-4567</p>
                  <p className="text-gray-400">+1 (555) 987-6543</p>
                </div>
              </div>
              <div className="flex items-start gap-4 bg-slate-800/50 p-6 rounded-xl border border-slate-700">
                <Mail className="w-6 h-6 text-blue-400 mt-1" />
                <div>
                  <h3 className="text-white font-semibold mb-2">Email</h3>
                  <p className="text-gray-400">info@medicare.com</p>
                  <p className="text-gray-400">support@medicare.com</p>
                </div>
              </div>
              <div className="flex items-start gap-4 bg-slate-800/50 p-6 rounded-xl border border-slate-700">
                <MapPin className="w-6 h-6 text-blue-400 mt-1" />
                <div>
                  <h3 className="text-white font-semibold mb-2">Address</h3>
                  <p className="text-gray-400">123 Healthcare Avenue</p>
                  <p className="text-gray-400">Medical District, MD 12345</p>
                </div>
              </div>
            </div>
          </div>

          <div data-aos="fade-left">
            <div className="space-y-6">
              <div>
                <input 
                  type="text" 
                  placeholder="Your Name" 
                  className="w-full bg-slate-800/50 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors"
                />
              </div>
              <div>
                <input 
                  type="email" 
                  placeholder="Your Email" 
                  className="w-full bg-slate-800/50 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors"
                />
              </div>
              <div>
                <textarea 
                  rows="5" 
                  placeholder="Your Message" 
                  className="w-full bg-slate-800/50 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors resize-none"
                ></textarea>
              </div>
              <button className="w-full bg-blue-500 hover:bg-blue-600 text-white py-4 rounded-lg font-semibold transition-all transform hover:scale-105">
                Send Message
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;