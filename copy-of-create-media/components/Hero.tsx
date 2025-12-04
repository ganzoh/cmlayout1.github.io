import React from 'react';
import { Play } from 'lucide-react';
import { Tape } from './ui/Tape';

export const Hero: React.FC = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-cm-green pt-20">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-grid-white bg-[size:40px_40px] opacity-20 pointer-events-none"></div>
      
      {/* Decorative Elements */}
      <div className="absolute top-1/4 left-10 w-32 h-32 bg-cm-yellow rounded-full blur-[80px] opacity-40 animate-pulse"></div>
      <div className="absolute bottom-1/4 right-10 w-48 h-48 bg-blue-500 rounded-full blur-[100px] opacity-30"></div>

      <div className="container mx-auto px-4 relative z-10 flex flex-col items-center text-center">
        
        {/* Main Headline Badge */}
        <div className="relative inline-block mb-8 transform -rotate-1">
          <Tape variant="yellow" className="-top-4 -left-8 -rotate-12" />
          <Tape variant="yellow" className="-bottom-4 -right-8 rotate-6" />
          
          <div className="bg-cm-paper border-4 border-black p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] max-w-3xl">
            <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-black uppercase leading-[0.9] tracking-tight text-cm-green">
              Stories<br/>That Move<br/>People
            </h1>
          </div>
        </div>

        {/* Subtitle */}
        <p className="font-mono text-cm-paper/80 max-w-xl text-lg md:text-xl mb-10 bg-black/20 backdrop-blur-sm p-4 border-l-4 border-cm-yellow">
          We specialize in telling engaging storytelling through people and video production tailored towards the people and culture segment.
        </p>

        {/* CTA */}
        <div className="flex flex-col md:flex-row gap-6">
            <button className="group relative px-8 py-4 bg-cm-yellow border-2 border-black font-mono font-bold text-black hover:translate-x-1 hover:translate-y-1 hover:shadow-none shadow-[4px_4px_0px_0px_#fff] transition-all">
                START A PROJECT
            </button>
            <button className="group flex items-center gap-3 px-8 py-4 bg-transparent border-2 border-cm-paper text-cm-paper hover:bg-cm-paper hover:text-cm-green transition-all font-mono font-bold">
                <Play size={20} className="fill-current" />
                WATCH REEL
            </button>
        </div>
      </div>
      
      {/* Bottom Torn Paper Edge */}
      <div className="absolute bottom-0 left-0 w-full h-12 bg-cm-paper torn-paper-top"></div>
    </section>
  );
};