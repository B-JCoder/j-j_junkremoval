import React from 'react';

const SecondaryServices = () => {
  const services = [
    "Garage cleanouts",
    "Rental/tenant cleanouts", 
    "Eviction cleanouts",
    "Office furniture removal",
    "Shed/deck demo debris",
    "Move-out junk",
    "Estate cleanouts"
  ];

  return (
    <section className="bg-black py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-8">
            Also Helping With...
          </h2>
          
          <div className="flex flex-wrap justify-center gap-4">
            {services.map((service, index) => (
              <span 
                key={index}
                className="bg-white/5 text-gray-300 px-4 py-2 rounded-lg text-sm border border-white/10 hover:border-green-400/50 transition-colors"
              >
                {service}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SecondaryServices;