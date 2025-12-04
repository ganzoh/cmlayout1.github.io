import React, { useState, useEffect } from 'react';
import { NAV_LINKS } from '../constants';
import { Menu, X } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'py-2 bg-cm-paper/90 backdrop-blur-md border-b border-cm-green/10' : 'py-6 bg-transparent'}`}>
      <div className="container mx-auto px-4 flex justify-between items-center">
        {/* Logo */}
        <a href="#" className="relative group">
            <div className="font-display font-black text-3xl tracking-tighter text-cm-green uppercase relative z-10 transform transition-transform group-hover:skew-x-2 group-hover:scale-105">
              Create <span className="text-outline-green">Media</span>
            </div>
            {/* Logo highlight effect */}
            <div className="absolute -bottom-1 left-0 w-full h-3 bg-cm-yellow -skew-x-12 -z-0 opacity-0 group-hover:opacity-100 transition-opacity"></div>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex space-x-8">
          {NAV_LINKS.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className="font-mono text-sm font-bold tracking-widest text-cm-green hover:text-cm-yellow hover:bg-cm-green px-2 py-1 transition-colors border border-transparent hover:border-cm-green"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-cm-green p-2 border-2 border-cm-green"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav Overlay */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-cm-paper border-b-2 border-cm-green p-4 flex flex-col space-y-4 shadow-xl">
           {NAV_LINKS.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className="font-display text-2xl font-bold text-cm-green uppercase hover:pl-4 transition-all"
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
};