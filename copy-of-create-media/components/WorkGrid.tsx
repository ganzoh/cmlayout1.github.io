import React from 'react';
import { PROJECTS } from '../constants';
import { Tape } from './ui/Tape';

export const WorkGrid: React.FC = () => {
  return (
    <section id="work" className="py-24 bg-cm-paper relative">
      <div className="container mx-auto px-4">
        
        <div className="flex justify-between items-end mb-16 border-b-4 border-cm-green pb-4">
            <h2 className="font-display text-6xl text-cm-green uppercase">Selected Work</h2>
            <span className="hidden md:block font-mono text-sm bg-black text-white px-2 py-1">2023 — 2025</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECTS.map((project, idx) => (
            <div key={project.id} className="group cursor-pointer">
              <div className="relative mb-4 transition-transform duration-300 group-hover:-translate-y-2">
                {/* Tape accent */}
                <Tape variant="clear" className="top-0 left-1/2 -translate-x-1/2 -mt-4" />
                
                {/* Image */}
                <div className="aspect-video bg-gray-200 border-2 border-black overflow-hidden relative shadow-[8px_8px_0px_0px_rgba(0,0,0,0.1)] group-hover:shadow-[12px_12px_0px_0px_rgba(232,255,0,1)] transition-shadow">
                  <div className="absolute inset-0 bg-cm-green/20 mix-blend-multiply opacity-0 group-hover:opacity-100 transition-opacity z-10"></div>
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                  />
                  
                  {/* Play Button Overlay */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-20">
                     <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center border-2 border-black">
                        <div className="w-0 h-0 border-t-[10px] border-t-transparent border-l-[18px] border-l-black border-b-[10px] border-b-transparent ml-1"></div>
                     </div>
                  </div>
                </div>
              </div>

              <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-display text-2xl text-cm-green uppercase leading-none mb-1">{project.title}</h3>
                    <p className="font-mono text-xs text-gray-500 uppercase tracking-widest">{project.category}</p>
                  </div>
                  <span className="font-mono text-xl font-bold text-transparent text-outline-green opacity-20 group-hover:opacity-100 transition-opacity">0{idx + 1}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Torn Edge Bottom */}
      <div className="absolute bottom-0 left-0 w-full h-12 bg-cm-green torn-paper-top"></div>
    </section>
  );
};