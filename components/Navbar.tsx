
import React from 'react';

const Navbar: React.FC = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex-shrink-0 flex items-center">
            <span className="text-2xl font-serif font-bold tracking-tight text-slate-900 uppercase">LUXE</span>
          </div>
          <div className="hidden md:flex space-x-8">
            <a href="#product" className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">Product</a>
            <a href="#details" className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">Specifications</a>
            <a href="#contact" className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">Contact</a>
          </div>
          <div>
             <a 
              href="#contact" 
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-full shadow-sm text-white bg-slate-900 hover:bg-slate-800 transition-all"
            >
              Order Now
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
