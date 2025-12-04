import React from 'react';
import { TEAM } from '../constants';
import { Pin } from './ui/Pin';
import { Tape } from './ui/Tape';

export const TeamSection: React.FC = () => {
  return (
    <section id="team" className="py-24 bg-cm-green relative overflow-hidden">
       <div className="absolute inset-0 bg-grid-white bg-[size:32px_32px] opacity-10 pointer-events-none"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="mb-16 text-center">
             <span className="bg-cm-yellow px-4 py-1 font-mono font-bold text-sm border border-black inline-block mb-4 transform -rotate-2">
                PEOPLE & CULTURE
            </span>
            <h2 className="font-display text-5xl text-cm-paper uppercase tracking-tighter">The Creators</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-start max-w-5xl mx-auto">
          {TEAM.map((member, index) => (
            <div 
                key={member.id} 
                className={`relative group ${index % 2 === 0 ? 'lg:rotate-2' : 'lg:-rotate-1 lg:mt-24'}`}
            >
              {/* Pin */}
              <Pin color="red" className="absolute -top-4 left-1/2 -translate-x-1/2 z-40 scale-125" />
              
              {/* Card Container */}
              <div className="bg-[#E6E6E6] p-0 shadow-2xl rounded-sm overflow-hidden transform transition-transform duration-500 hover:scale-[1.02] hover:z-20">
                
                {/* Image Area */}
                <div className="relative h-[400px] w-full bg-gray-200 overflow-hidden">
                     {/* Overlay texture */}
                     <div className="absolute inset-0 bg-gradient-to-b from-black/0 to-black/10 z-10 pointer-events-none mix-blend-multiply"></div>
                     <img 
                        src={member.image} 
                        alt={member.name} 
                        className="w-full h-full object-cover filter contrast-[1.1] saturate-[0.9]"
                     />
                </div>

                {/* Text Area */}
                <div className="p-8 pb-10 relative bg-[#E6E6E6]">
                    {/* Dashed Line */}
                    <div className="absolute top-0 left-4 right-4 h-px border-t-2 border-dashed border-gray-400/50"></div>

                    <h3 className="font-sans text-4xl font-light tracking-wide text-gray-900 mt-4 mb-2 uppercase">
                        {member.name}
                    </h3>
                    <div className="w-full h-px bg-gray-800 mb-2"></div>
                    <p className="font-mono text-sm tracking-widest text-gray-600 uppercase mb-6">
                        {member.role}
                    </p>

                    <p className="font-mono text-gray-700 text-sm leading-relaxed mb-8 border-l-2 border-gray-400 pl-4">
                        {member.quote}
                    </p>

                    <div className="flex gap-3">
                        {member.tags.map((tag, i) => (
                             <span key={i} className={`px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${i === 0 ? 'bg-yellow-400 text-black' : 'bg-green-400 text-black'}`}>
                                {tag}
                             </span>
                        ))}
                    </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};