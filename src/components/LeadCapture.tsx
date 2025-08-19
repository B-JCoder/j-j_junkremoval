import React, { useState } from 'react';
import { Phone, Calculator, Upload } from 'lucide-react';

const LeadCapture = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    city: '',
    items: '',
    preferredTime: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
  };

  return (
    <section className="bg-gray-900 py-12 sm:py-16 lg:py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-8 sm:mb-12 lg:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-3 sm:mb-4">
              Ready to Make Space?
            </h2>
            <p className="text-base sm:text-lg lg:text-xl text-gray-300 px-4">
              Fast, friendly junk removal—today or tomorrow.
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12">
            {/* Quick Call Section */}
            <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 sm:p-8 border border-white/10 text-center">
              <h3 className="text-white font-bold text-xl sm:text-2xl mb-4 sm:mb-6">Call Now</h3>
              <a 
                href="tel:256-531-7921"
                className="bg-green-500 hover:bg-green-600 text-black px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-bold text-lg sm:text-xl transition-all duration-300 transform hover:scale-105 inline-flex items-center gap-3 mb-4 sm:mb-6"
              >
                <Phone className="h-6 w-6" />
                <span className="hidden sm:inline">256-531-7921</span>
                <span className="sm:hidden">Call Now</span>
              </a>
              <p className="text-gray-400 text-sm sm:text-base">
                Speak to a real person in minutes
              </p>
            </div>
            
            {/* Lead Form */}
            <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 sm:p-8 border border-white/10">
              <h3 className="text-white font-bold text-xl sm:text-2xl mb-4 sm:mb-6 flex items-center gap-2">
                <Calculator className="h-5 w-5 sm:h-6 sm:w-6 text-green-400" />
                Get Free Estimate
              </h3>
              
              <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4">
                <div>
                  <label htmlFor="name" className="block text-white font-medium mb-1 sm:mb-2 text-sm sm:text-base">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-3 sm:px-4 py-2 sm:py-3 bg-black/50 border border-white/20 rounded-lg text-white focus:border-green-400 focus:outline-none transition-colors text-sm sm:text-base"
                    required
                  />
                </div>
                
                <div>
                  <label htmlFor="phone" className="block text-white font-medium mb-1 sm:mb-2 text-sm sm:text-base">
                    Phone
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-3 sm:px-4 py-2 sm:py-3 bg-black/50 border border-white/20 rounded-lg text-white focus:border-green-400 focus:outline-none transition-colors text-sm sm:text-base"
                    required
                  />
                </div>
                
                <div>
                  <label htmlFor="city" className="block text-white font-medium mb-1 sm:mb-2 text-sm sm:text-base">
                    City
                  </label>
                  <select
                    id="city"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    className="w-full px-3 sm:px-4 py-2 sm:py-3 bg-black/50 border border-white/20 rounded-lg text-white focus:border-green-400 focus:outline-none transition-colors text-sm sm:text-base"
                    required
                  >
                    <option value="">Select your city</option>
                    <option value="arab">Arab</option>
                    <option value="huntsville">Huntsville</option>
                    <option value="albertville">Albertville</option>
                    <option value="guntersville">Guntersville</option>
                    <option value="cullman">Cullman</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                
                <div>
                  <label htmlFor="items" className="block text-white font-medium mb-1 sm:mb-2 text-sm sm:text-base">
                    Describe Items
                  </label>
                  <textarea
                    id="items"
                    name="items"
                    value={formData.items}
                    onChange={handleChange}
                    rows={3}
                    placeholder="Tell us what you need removed or upload photos..."
                    className="w-full px-3 sm:px-4 py-2 sm:py-3 bg-black/50 border border-white/20 rounded-lg text-white focus:border-green-400 focus:outline-none transition-colors resize-none text-sm sm:text-base"
                    required
                  />
                </div>
                
                <div>
                  <label htmlFor="preferredTime" className="block text-white font-medium mb-1 sm:mb-2 text-sm sm:text-base">
                    Preferred Date/Time
                  </label>
                  <input
                    type="text"
                    id="preferredTime"
                    name="preferredTime"
                    value={formData.preferredTime}
                    onChange={handleChange}
                    placeholder="e.g., Today afternoon, Tomorrow morning, etc."
                    className="w-full px-3 sm:px-4 py-2 sm:py-3 bg-black/50 border border-white/20 rounded-lg text-white focus:border-green-400 focus:outline-none transition-colors text-sm sm:text-base"
                  />
                </div>
                
                <button
                  type="submit"
                  className="w-full bg-green-500 hover:bg-green-600 text-black px-4 sm:px-6 py-3 sm:py-4 rounded-lg font-bold text-base sm:text-lg transition-all duration-300 transform hover:scale-105"
                >
                  Get My Free Estimate
                </button>
                
                <p className="text-xs text-gray-500 text-center leading-tight">
                  Your info is safe with us. We'll only contact you about your request.
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LeadCapture;