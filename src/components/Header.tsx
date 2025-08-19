import React from 'react';
import { Phone, Mail } from 'lucide-react';

const Header = () => {
  return (
    <div className="bg-black/95 backdrop-blur-sm border-b border-white/10 sticky top-0 z-50">
      {/* Top Utility Strip */}
      <div className="bg-green-500 text-black py-2 px-4">
        <div className="container mx-auto text-center text-xs sm:text-sm font-medium">
          Serving Arab • Huntsville • Albertville • Guntersville • Cullman
        </div>
      </div>
      
      {/* Main Header */}
      <div className="container mx-auto px-4 py-3 lg:py-4">
        <div className="flex flex-col lg:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3 text-white">
            <img 
              src="/junkremovallogo.png" 
              alt="J&J Junk Removal Logo" 
              className="h-10 w-10 sm:h-12 sm:w-12 object-contain"
            />
            <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold">J&J Junk Removal</h1>
          </div>
          
          <div className="flex flex-col sm:flex-row items-center gap-3 lg:gap-4 text-white">
            <a 
              href="tel:256-531-7921" 
              className="flex items-center gap-2 hover:text-green-400 transition-colors text-sm sm:text-base"
            >
              <Phone className="h-4 w-4" />
              <span className="font-semibold">Call/Text: 256-531-7921</span>
            </a>
            <div className="hidden lg:block w-px h-6 bg-white/20"></div>
            <a 
              href="mailto:jhouston62612@gmail.com" 
              className="flex items-center gap-2 hover:text-green-400 transition-colors text-xs sm:text-sm"
            >
              <Mail className="h-4 w-4" />
              <span className="hidden sm:inline">jhouston62612@gmail.com</span>
              <span className="sm:hidden">Email Us</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;