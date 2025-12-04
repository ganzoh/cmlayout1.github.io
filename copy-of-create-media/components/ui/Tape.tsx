import React from 'react';

interface TapeProps {
  className?: string;
  variant?: 'yellow' | 'white' | 'clear';
  rotation?: string;
}

export const Tape: React.FC<TapeProps> = ({ className = '', variant = 'yellow', rotation = '-rotate-2' }) => {
  const baseClasses = "absolute h-8 w-24 shadow-sm z-20 backdrop-blur-[1px]";
  
  const variants = {
    yellow: "bg-yellow-200/80 border-l-2 border-r-2 border-white/20",
    white: "bg-white/80 border-l-2 border-r-2 border-gray-100/20",
    clear: "bg-white/30 border-l-2 border-r-2 border-white/10",
  };

  return (
    <div className={`${baseClasses} ${variants[variant]} ${rotation} ${className}`}>
       {/* Texture overlay */}
       <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/aged-paper-texture.png')]"></div>
    </div>
  );
};